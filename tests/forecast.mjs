// Run after tools/build.py. Exercise the shipped SQL, WASM and model on synthetic history.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { createRequire } from 'node:module';

const code = readFileSync(new URL('../Migaku-Custom-Stats.user.js', import.meta.url), 'utf8');
function section(from, to) {
  const start = code.indexOf(from), end = code.indexOf(to, start);
  assert.ok(start >= 0 && end > start, from);
  return code.slice(start, end);
}
const sql = section('const initSqlJs = (() =>', '\n\n;\n');
const init = new Function('require', '__dirname', sql + '\nreturn initSqlJs')(createRequire(import.meta.url), '.');
const binary = code.match(/function portableWasm\(\) \{return `([^`]+)`/)[1];
const SQL = await init({ wasmBinary: gunzipSync(Buffer.from(binary, 'base64')) });
const db = new SQL.Database();
const date = new Date(2026, 9, 31);
const today = 2400;
const { fetchDueStats, fitForecast, projectDue } = new Function('db', 'date', 'today', `
  const APP_SETTINGS = { DEFAULT_DECK_ID: "all" }, STUDY_ROLLOVER_HOUR = 4;
  const getChartDayNumber = () => today, getStudyDate = () => new Date(date);
  const loadDatabase = () => db;
  const logger = {warn: (_, e) => { throw e }, error: (_, e) => { throw e }};
  ${section('const DUE_QUERY =', 'const INTERVAL_QUERY =')}
  ${section('const forecastDaysAhead =', 'async function fetchIntervalStats(')}
  return { fetchDueStats, fitForecast, projectDue }`)(db, date, today);

// Exercise the actual selection logic without needing a browser or Vue app.
const storage = new Map();
const vue = {ref: value => ({ value }), computed: get => ({ get value() { return get(); } })};
const makePicker = new Function('vue', 'storage', `
  const APP_SETTINGS = { DEFAULT_DECK_ID: "all" };
  const saveSetting = (key, value) => storage.set(key, value);
  const localStorage = {getItem: key => storage.get(key)};
  ${section('function useStatsDecks(', 'function useStatsDeckPicker(')}
  return useStatsDecks;`)(vue, storage);
const lang = vue.ref('ja');
const decks = vue.ref([{id:'all',lang:'all'}, {id:'1',lang:'ja'}, {id:'2',lang:'ja'}, {id:'3',lang:'en'}]);
const picker = makePicker(lang, decks);
picker.restoreDecks('2'); // existing single-deck installation
assert.equal(picker.selectedDeckId.value, '["2"]');
picker.restoreDecks();
assert.equal(picker.selectedDeckId.value, '["2"]');
picker.applyDecks(new Set(['1']), false);
decks.value.push({id:'5', lang:'ja'});
assert.equal(picker.selectedDeckId.value, '["1","5"]');
lang.value = 'en';
picker.restoreDecks();
assert.equal(picker.selectedDeckId.value, 'all');
lang.value = 'ja';
picker.restoreDecks();
assert.equal(picker.selectedDeckId.value, '["1","5"]');
picker.applyDecks(new Set(['1']), true);
decks.value.push({id:'6', lang:'ja'});
assert.equal(picker.selectedDeckId.value, '["1"]');
picker.applyDecks(new Set(['1','2','5','6']), false);
assert.equal(picker.selectedDeckId.value, 'all');

const zeros = () => Array(15).fill(0);
const due = zeros();
due[0] = 100;
due[7] = 30;
const forecast = (rows, initial = due) => fitForecast(rows, today, [zeros(), zeros(), zeros(), zeros(), initial]);
assert.equal(forecast([]), null);
assert.equal(forecast(Array.from({length: 50}, (_, i) => [i, today - 1, 2, 1])), null);
assert.equal(projectDue(null, 0), null);

// 20% failed and all those cards returned at +7 and +14 in older history.
// Vary only the recent pass rate. Today's results are incomplete.
function history(failures) {
  const rows = [];
  for (let i = 0; i < 100; i++) {
    rows.push([i, today - 30, i < 20 ? 1 : 2, 1]);
    if (i < 20) rows.push([i, today - 23, 2, 1], [i, today - 16, 2, 1]);
    rows.push([100 + i, today - 1, i < failures ? 1 : 2, i < failures ? 3 : 1]);
    rows.push([200 + i, today, 1, 1]);
  }
  return rows;
}
for (const fails of [0, 20, 40, 100]) {
  const model = forecast(history(fails));
  assert.equal(model.pass, (100 - fails) / 100);
  const { cards, reviews } = projectDue(model, 0);
  assert.equal(cards[0], null);
  assert.equal(cards[7], 30 + fails);
  assert.equal(cards[14], fails + Math.round(30 * fails / 100)); // no recursive returns
  assert.ok(reviews.every((v, i) => v >= cards[i]));
}

// 2 first reviews/day over 14 days, 1/day over 28 days. A second encounter on the same day is
// another review, never another card. The one start today already has a due date.
const rows = history(0);
for (let i = 0; i < 28; i++) {
  rows.push([300 + i, today - 14, 0, 2], [300 + i, today - 7, 2, 1]);
}
rows.push([400, today, 0, 1]);
const model = forecast(rows, zeros());
assert.equal(model.started, 2);
assert.equal(model.started28, 1);
assert.equal(projectDue(model, 0).cards[7], 0);
assert.equal(projectDue(model, model.started).cards[7], 3);
assert.equal(projectDue(model, model.started).reviews[7], 5);
assert.equal(projectDue(model, 3).cards[7], 5);
assert.equal(projectDue(model, model.started).cards[8], 4);

// A card just seen yesterday comes back more often than one on a long
// interval. The older cohort has no +1 returns, the short one always does.
const repeats = [];
for (let i = 0; i < 30; i++) {
  repeats.push([i, today - 12, 0, 1], [i, today - 11, 2, 1], [i, today - 10, 2, 1]);
  repeats.push([100 + i, today - 11, 2, 1]);
}
const bucket = [zeros(), zeros(), zeros(), zeros(), zeros()];
bucket[0][0] = 60;
bucket[4][0] = 100;
// The day -10 non-return gets slightly more weight than the day -11 return.
assert.equal(projectDue(fitForecast(repeats, today, bucket), 0).cards[1], 29);

// Distinguish a measured pass rate, a detected target and a manual override.
const config = new Map();
const stores = new Map();
const doc = {getElementById: () => ({__vue_app__:{config:{globalProperties:{$pinia:{_s:stores}}}}})};
const { readSettings, targetPercent, spacingRatio } = new Function('document', 'localStorage', 'saveSetting', `
  const sampleDays = 28, forecastDaysAhead = 14;
  ${section('function targetPercent(', 'async function fetchDueStats(')}
  return {readSettings:forecastSettings, targetPercent, spacingRatio};`)(
    doc, {getItem: key => config.get(key)}, (key, value) => config.set(key, value));
for (const v of ['80%', 0.8, '0.8', 80, '0,8', '80,0 %']) assert.equal(targetPercent(v), 80);
assert.equal(targetPercent('82,5 %'),82.5);
for (const v of [0, 1, NaN, -80, 120, '80 cards', '0.8%', '0x50', true, null]) assert.equal(targetPercent(v), null);
stores.set('study', {passRate: 0.77});
assert.equal(readSettings('ja', today).target, null);
stores.set('study', {studySettings:{ja:{desiredRetention:0.85}}});
assert.equal(readSettings('ja', today - 2).target, 85);
assert.equal(readSettings('fr', today - 2).target, null);
stores.get('study').studySettings.ja.desiredRetention = 80;
const changed = readSettings('ja', today);
assert.equal(changed.target, 80);
assert.equal(changed.previous, 85);
assert.equal(changed.since, today);
assert.ok(spacingRatio(changed) > 1 && spacingRatio(changed) < 1.75);
assert.equal(readSettings('ja', today + 2).since, today);
assert.equal(readSettings('ja', today + 42).previous, null);
stores.set('settings', {fsrsRetention:90});
assert.equal(readSettings('ja', today).target, null);
config.set('migaku-due-retention-v1:ja',JSON.stringify({manual:80, target:80}));
assert.equal(readSettings('ja', today).target, 80);
assert.equal(readSettings('en', today).target, 90);
stores.set('settings', {fsrsEnabled:false, fsrsRetention:90});
assert.equal(readSettings('en', today).target, null);

const shift = {...changed, since:today-2};
// Equal raw counts. A successful review yesterday matters more than a
// failure two weeks ago. Today's incomplete results cannot affect recall.
const weighted = [];
for (let i=0; i<20; i++) {
  weighted.push([i,today-14,1,1],[i+20,today-1,2,1],[i+40,today,1,1]);
}
assert.ok(forecast(weighted).pass > 0.7 && forecast(weighted).pass < 0.8);
assert.equal(forecast(weighted).correct, 20);
assert.equal(forecast(weighted).graded, 40);

// A goal is not an observed success rate. With no change of schedule,
// neither 80% nor 95% should manufacture failures or successful answers.
const actual = history(20);
const compare = target => fitForecast(actual, today, [zeros(),zeros(),zeros(),zeros(),due], null, {target});
assert.deepEqual(compare(80).cards, compare(95).cards);
const oldDates = compare(80);
// Today's grades stay out of the average. Their actual next dates are useful,
// including bookings beyond the horizon which displace old seven-day returns.
for (const row of actual) if (row[1] === today) row[4] = today + 25;
const longDates = compare(80);
assert.equal(longDates.pass, oldDates.pass);
assert.equal(longDates.graded, oldDates.graded);
assert.ok(longDates.cards[7] < oldDates.cards[7]);
assert.ok(longDates.cards[7] >= due[7]);
for (const row of actual) if (row[1] === today) row[4] = today + 4;
assert.ok(compare(80).cards[4] > longDates.cards[4]);

// Older successes came back after seven days. The recent booking is
// informative even if there is not a single complete week on the new target.
function scenario(nextDue, settings, beforeType=2) {
  const events=[];
  for (let i=0;i<100;i++) {
    events.push([i,today-20,beforeType,1],[i,today-13,2,1],
      [i+100,today-1,2,1,nextDue],[i+200,today-1,1,2,nextDue]);
  }
  const fitted=fitForecast(events,today,[zeros(),zeros(),zeros(),zeros(),due],null,settings);
  const projected=projectDue(fitted,0);
  assert.ok(Math.abs(fitted.pass - scenarioPass) < 1e-10);
  assert.ok(projected.reviews.every((v,i)=>!i || v>=projected.cards[i]));
  assert.ok(projected.cards.every((v,i)=>!i || (v>=due[i] && v<=130)));
  return projected;
}
const olderWeight = 1 + 3 * 2 ** (-12 / 3);
const scenarioPass = (400 + 100 * olderWeight) / (800 + 100 * olderWeight);
const unchanged = scenario(null, {target:85});
const moved = scenario(null, shift);
assert.ok(moved.cards[7]<unchanged.cards[7] && moved.cards[10]>unchanged.cards[10]);
assert.deepEqual(scenario(null,{...shift,since:today-42}),scenario(null,{target:80}));
assert.ok(scenario(today+6,{target:80}).cards[7]>scenario(today+11,{target:80}).cards[7]);
assert.ok(scenario(today+11,shift).cards[12]>scenario(null,shift).cards[12]);
assert.equal(scenario(null,shift,1).cards[7],scenario(null,{target:80},1).cards[7]);
assert.ok(scenario(today+6,shift).cards[7] >= due[7]);


db.run(`CREATE TABLE deck(id INTEGER, lang TEXT, del INTEGER);
  CREATE TABLE card(id INTEGER, deckId INTEGER, created INTEGER, lessonId TEXT,
    del INTEGER, seedDel INTEGER, suspended INTEGER, interval INTEGER, balancedDue INTEGER);
  CREATE TABLE review(cardId INTEGER, day INTEGER, type INTEGER, del INTEGER);
  INSERT INTO deck VALUES (1,'ja',0),(2,'ja',0),(3,'en',0),(4,'ja',1);`);
const at = offset => new Date(2026, 9, 31 + offset, 4).getTime();
for (let i = 0; i < 14; i++) {
  for (const deck of [1,2,3,4,5,6,7]) {
    const id = deck * 100 + i;
    db.run('INSERT INTO card VALUES(?,?,?,?,?,?,?,?,?)',
      [id, deck < 5 ? deck : 1, at(-14), deck === 2 ? 'lesson' : null,
       +(deck === 5), +(deck === 6), +(deck === 7), deck === 1 ? 10 : 30, today + 7]);
    db.run('INSERT INTO review VALUES(?,?,0,0)', [id, today - 14]);
    if (deck !== 2) db.run('INSERT INTO review VALUES(?,?,1,0)', [id, today - 7]);
    db.run('INSERT INTO review VALUES(?,?,2,0),(?,?,1,1)', [id, today - 7, id, today - 7]);
  }
}
db.run('INSERT INTO card VALUES (999,1,?,NULL,0,0,0,0,0),(998,1,?,NULL,0,0,0,0,0)',
       [at(-14) - 1, at(0)]);
const custom = await fetchDueStats('ja', '1');
const academy = await fetchDueStats('ja', '2');
const both = await fetchDueStats('ja', 'all', 'All time');
assert.equal(custom.learningCounts[7], 14);
assert.equal(academy.knownCounts[7], 14);
assert.equal(both.counts[7], 28);
assert.equal(both.counts.length, 15);
assert.equal(custom.forecast.started, 1);
assert.equal(academy.forecast.started28, 0.5);
assert.equal(academy.forecast.started, 1);
assert.equal(both.forecast.started, 2);
assert.equal(both.forecast.pass, 0.5);
assert.equal(custom.forecast.pass, 0);
assert.equal(academy.forecast.pass, 1);
assert.equal(projectDue(custom.forecast, 0).reviews[7], 28);
assert.equal(projectDue(both.forecast, 0).cards[7], 28);
assert.equal(projectDue(both.forecast, both.forecast.started).cards[7], 32);
assert.equal(projectDue(both.forecast, both.forecast.started28).cards[7], 30);
assert.equal((await fetchDueStats('ja', '99')).forecast, null);
// An introduction followed by real grades counts as one start and one
// graded card-day. A retry cannot turn a missed card into two successes.
db.run('INSERT INTO review VALUES(100,?,0,0),(100,?,2,0)', [today-7, today-7]);
const mixedGrades = (await fetchDueStats('ja', 'all')).forecast;
assert.equal(mixedGrades.correct, 14);
assert.equal(mixedGrades.graded, 28);
assert.equal(mixedGrades.started, 29/14);
db.run('DELETE FROM review WHERE cardId=100 AND day=? AND type=0', [today-7]);
// With the same distribution, clear today's backlog before estimating returns.
db.run('UPDATE card SET balancedDue=? WHERE deckId=1 AND interval > 0', [today-2]);
const late = await fetchDueStats('ja', '1');
assert.equal(late.counts[0], 0);
assert.equal(late.forecast.cards[0], 14);
assert.equal(projectDue(late.forecast, 0).cards[0], null);
// Simulate a long pause with seven creations a day and no recent starts.
db.run('DELETE FROM review; DELETE FROM card');
db.run("INSERT INTO deck VALUES (5,'ja',0)");
db.run(`WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<98)
  INSERT INTO card SELECT i,1,?,NULL,0,0,0,30,? FROM n`, [at(-6),today+7]);
db.run('INSERT INTO review SELECT id,?,2,0 FROM card', [today-12]);
db.run("INSERT INTO card VALUES(501,5,0,'course',0,0,0,30,?),(502,2,0,'course',0,0,0,30,?)",
  [today+7,today+7]);
const selected = JSON.stringify(['1', '2']);
const paused = await fetchDueStats('ja', selected);
assert.equal(paused.counts[7], 99);
assert.equal(paused.forecast.started, 0);
assert.equal(paused.forecast.started28, 0);
assert.equal(paused.forecast.sparseStarts, true);
for (const [age, grade] of [[90,0], [89,1], [89,2], [87,2]]) {
  db.run('INSERT INTO review SELECT id,?,?,0 FROM card WHERE deckId = 1', [today-age,grade]);
}
const restored = (await fetchDueStats('ja', selected)).forecast;
assert.equal(restored.started, 0);
assert.equal(restored.usedOlder, true);
assert.equal(restored.sparseStarts, false);
assert.equal(projectDue(restored, 0).cards[7], 99);
assert.equal(projectDue(restored, 7).cards[7], 99 + 3*7);
assert.equal(projectDue(restored, 7).reviews[7], 99 + 4*7);

// Even without recent creations a custom pace can use earlier introductions.
db.run('UPDATE card SET created=0');
const noCreations = (await fetchDueStats('ja', selected)).forecast;
assert.deepEqual(projectDue(noCreations, 7), projectDue(restored, 7));
// Separate 14/28-day boundaries, same-day retries and incomplete today.
for (const [id, age] of [[11,28],[12,29],[13,15],[14,14],[14,14],[15,0]]) {
  db.run('INSERT INTO review VALUES(?,?,0,0)', [id,today-age]);
}
const windows = (await fetchDueStats('ja', selected)).forecast;
assert.equal(windows.started, 1/14);
assert.equal(windows.started28, 3/28);
assert.equal(windows.startedToday, 1);

// Run the transition through the released SQL for both course and custom cards.
// Keep scheduled bars identical and let only the forecast move.
db.run('DELETE FROM review; DELETE FROM card');
for (const deck of [1,2]) {
  const offset = deck * 1000;
  db.run(`WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<160)
    INSERT INTO card SELECT ? + i, ?, 0, ?, 0,0,0,30,? FROM n`,
    [offset,deck,deck===2 ? 'lesson' : null,today+30]);
  for (const [age,min,max] of [[20,1,80],[13,1,80],[1,81,120]]) {
    db.run('INSERT INTO review SELECT id,?,2,0 FROM card WHERE id BETWEEN ? AND ?',
      [today-age,offset+min,offset+max]);
  }
  db.run('UPDATE card SET balancedDue=? WHERE id BETWEEN ? AND ?', [today,offset+121,offset+150]);
  db.run('UPDATE card SET balancedDue=? WHERE id BETWEEN ? AND ?', [today+7,offset+151,offset+160]);
}
const before = {};
for (const selection of ['1','2','all']) before[selection]=await fetchDueStats('ja',selection);
globalThis.localStorage={getItem:()=>JSON.stringify({manual:80,target:80,previous:85,since:today-2})};
try {
  for (const selection of ['1','2','all']) {
    const after=await fetchDueStats('ja',selection);
    const old=before[selection];
    assert.deepEqual(after.counts,old.counts);
    assert.ok(after.forecast.cards[7]<old.forecast.cards[7]);
    assert.ok(after.forecast.cards[10]>old.forecast.cards[10]);
    assert.equal(after.forecast.settings.target,80);
    assert.equal(after.forecast.pass,1);
    assert.equal(after.counts[7],selection==='all'?20:10);
  }
} finally { delete globalThis.localStorage; }


db.close();

// Hold out the next fortnight. Each synthetic card has a difficulty and
// a stochastic next interval. Five days before the cutoff, successful
// intervals lengthen by 45%. No starts, no backlog, no future grades in fit.
// This is a controlled change in spacing, not an implementation of FSRS.
function holdout(seed) {
  const random = () => (seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296;
  const days = [], observed = zeros(), scheduled = Array.from({length:5}, zeros);
  const since = today - 5;
  for (let id=0; id<6000; id++) {
    let interval = 1 + Math.floor(random() * 43);
    let day = today - 100 + Math.floor(random() * interval);
    const hard = random() < 0.16, first = days.length;
    while (day <= today + 14) {
      const ok = random() < (hard ? 0.62 : 0.87) - (interval >= 20 ? 0.025 : 0);
      if (day > today) observed[day-today]++;
      else if (day >= today-61) days.push([id,day,ok ? 2 : 1,ok ? 1 : 2]);
      const spacing = ok ? (interval * (hard ? 1.27 : 1.75) + 1) * (day >= since ? 1.45 : 1)
        : Math.max(1, interval * (hard ? 0.1 : 0.22));
      interval = Math.max(1, Math.min(150, Math.round(spacing * (0.8 + random()*0.4))));
      if (day <= today && day + interval > today) {
        const offset = day + interval - today;
        const group = [1,3,7,19,Infinity].findIndex(limit => interval <= limit);
        if (offset <= 14) scheduled[group][offset]++;
        for (let j=first; j<days.length; j++) days[j][4] = day + interval;
      }
      day += interval;
    }
  }
  const forecast = fitForecast(days,today,scheduled,null,{target:80,previous:85,since});
  const prediction = projectDue(forecast,0);
  return observed.slice(1).map((count,i) => {
    const booked = scheduled.reduce((sum,bucket) => sum + bucket[i+1],0);
    assert.ok(prediction.cards[i+1] >= booked);
    assert.ok(prediction.reviews[i+1] >= prediction.cards[i+1]);
    return prediction.cards[i+1] - count;
  });
}
const errors = Array.from({length:30}, (_,i) => holdout(i+1)).flat();
const mean = values => values.reduce((a,b) => a+b,0) / values.length;
const mae = mean(errors.map(Math.abs)), bias = mean(errors);
console.log('Synthetic 14-day holdout, 30 decks of 6,000 cards. MAE',mae.toFixed(1),'bias',bias.toFixed(1));
assert.ok(mae < 10 && Math.abs(bias) < 5);
console.log('Cards Due forecasts passed for custom, Academy, mixed and empty decks.');
