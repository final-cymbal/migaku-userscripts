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
const forecast = (rows, initial = due) => fitForecast(rows, today, 42, [zeros(), zeros(), zeros(), zeros(), initial]);
assert.equal(forecast([]), null);
assert.equal(forecast(Array.from({length: 50}, (_, i) => [i, today - 1, 2, 1])), null);
assert.equal(projectDue(null, 'none'), null);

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
  const { cards, reviews } = projectDue(model, 'none');
  assert.equal(cards[0], null);
  assert.equal(cards[7], 30 + fails);
  assert.equal(cards[14], fails + Math.round(30 * fails / 100)); // no recursive returns
  assert.ok(reviews.every((v, i) => v >= cards[i]));
}

// 2 starts/day, 3 additions/day. A second encounter on the same day is
// another review, never another card. The one start today already has a due date.
const rows = history(0);
for (let i = 0; i < 28; i++) {
  rows.push([300 + i, today - 14, 0, 2], [300 + i, today - 7, 2, 1]);
}
rows.push([400, today, 0, 1]);
const model = forecast(rows, zeros());
assert.equal(model.started, 2);
assert.equal(model.added, 3);
assert.equal(projectDue(model, 'none').cards[7], 0);
assert.equal(projectDue(model, 'started').cards[7], 3);
assert.equal(projectDue(model, 'started').reviews[7], 5);
assert.equal(projectDue(model, 'added').cards[7], 5);
assert.equal(projectDue(model, 'started').cards[8], 4);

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
assert.equal(projectDue(fitForecast(repeats, today, 0, bucket), 'none').cards[1], 30);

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
assert.equal(custom.forecast.added, 1);
assert.equal(academy.forecast.added, 0);
assert.equal(academy.forecast.started, 1);
assert.equal(both.forecast.started, 2);
assert.equal(both.forecast.pass, 0.5);
assert.equal(custom.forecast.pass, 0);
assert.equal(academy.forecast.pass, 1);
assert.equal(projectDue(custom.forecast, 'none').reviews[7], 28);
assert.equal(projectDue(both.forecast, 'none').cards[7], 28);
assert.equal(projectDue(both.forecast, 'started').cards[7], 32);
assert.equal(projectDue(both.forecast, 'added').cards[7], 30);
assert.equal((await fetchDueStats('ja', '99')).forecast, null);
// With the same distribution, clear today's backlog before estimating returns.
db.run('UPDATE card SET balancedDue=? WHERE deckId=1 AND interval > 0', [today-2]);
const late = await fetchDueStats('ja', '1');
assert.equal(late.counts[0], 0);
assert.equal(late.forecast.cards[0], 14);
assert.equal(projectDue(late.forecast, 'none').cards[0], null);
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
assert.equal(paused.forecast.added, 7);
assert.equal(paused.forecast.sparseStarts, true);
for (const [age, grade] of [[90,0], [89,1], [89,2], [87,2]]) {
  db.run('INSERT INTO review SELECT id,?,?,0 FROM card WHERE deckId = 1', [today-age,grade]);
}
const restored = (await fetchDueStats('ja', selected)).forecast;
assert.equal(restored.started, 0);
assert.equal(restored.usedOlder, true);
assert.equal(restored.sparseStarts, false);
assert.equal(projectDue(restored, 'none').cards[7], 99);
assert.equal(projectDue(restored, 'added').cards[7], 99 + 3*7);
assert.equal(projectDue(restored, 'added').reviews[7], 99 + 4*7);

db.close();
console.log('Cards Due forecasts passed for custom, Academy, mixed and empty decks.');
