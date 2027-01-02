// Run after tools/build.py. Exercise the shipped SQL, WASM and review counts on synthetic history.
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
const {readAccuracy, accuracyPercentages, getStudyDate, getChartDayNumber} = new Function(`
  const APP_SETTINGS = { DEFAULT_DECK_ID: 'all' };
  ${section('function accuracyPercentages(', 'async function liveAccuracy(')}
  ${section('const STUDY_ROLLOVER_HOUR =', 'const WORD_QUERY =')}
  ${section('function readAccuracy(', 'const ReviewAccuracy =')}
  return {readAccuracy, accuracyPercentages, getStudyDate, getChartDayNumber};
`)();

assert.deepEqual(accuracyPercentages(72, 12), ['83.3%', '16.7%']);
assert.deepEqual(accuracyPercentages(0, 0), ['—', '—']);
assert.deepEqual(accuracyPercentages(1, 1), ['0%', '100%']);
assert.deepEqual(accuracyPercentages(1, 0), ['100%', '0%']);

const at = (day, hour, minute = 0) => new Date(2026, 11, day, hour, minute).getTime();
const today = getChartDayNumber(getStudyDate(at(28, 8)));
assert.equal(getChartDayNumber(getStudyDate(at(29, 3, 59))), today);
assert.equal(getChartDayNumber(getStudyDate(at(29, 4))), today + 1);
db.run(`
  CREATE TABLE deck(id INTEGER PRIMARY KEY, lang TEXT);
  INSERT INTO deck VALUES (1,'ja'),(2,'ja'),(3,'en');
  CREATE TABLE card(id INTEGER PRIMARY KEY, deckId INTEGER);
  INSERT INTO card VALUES (11,1),(12,1),(21,2),(22,2),(31,3);
  CREATE TABLE review(id INTEGER PRIMARY KEY, cardId INTEGER, deckId INTEGER, day INTEGER, type INTEGER, del INTEGER);
`);
for (const row of [
  [at(27,8), 11,1,today-1,2,0],
  [at(28,6), 11,1,today,1,0],
  [at(28,8), 11,1,today,1,0],
  [at(28,18),11,1,today,2,0], // successful retry stays a morning miss
  [at(28,10),12,1,today,0,0], // introduction
  [at(28,11),12,1,today,1,1], // deleted
  [at(28,12),21,2,today,2,0],
  [at(28,14),21,2,today,2,0],
  [at(29,3), 22,2,today,2,0], // night of the same study day
  [at(28,19),31,3,today,1,0], // different language
  [at(29,4), 11,1,today+1,1,0]
]) db.run('INSERT INTO review VALUES (?,?,?,?,?,?)', row);

const all = () => readAccuracy(db,'ja','all',today-2,today);
const result = all();
assert.deepEqual(result.days, [{total:3,misses:1},{total:1,misses:0},{total:0,misses:0}]);
assert.deepEqual(result.total, {total:4,misses:1});
assert.deepEqual(result.timed, result.total);
assert.deepEqual(result.times, [
  {total:1,misses:0}, {total:2,misses:1}, {total:1,misses:0}, {total:0,misses:0}
]);
const selected = deck => readAccuracy(db,'ja',JSON.stringify(deck),today,today).total;
assert.deepEqual(selected(['1']), {total:1,misses:1});
assert.deepEqual(selected(['2']), {total:2,misses:0});
assert.deepEqual(selected(['1','2']), result.days[0]);
db.run('ALTER TABLE review DROP COLUMN deckId');
assert.deepEqual(all(), result);
assert.deepEqual(selected(['2']), {total:2,misses:0});
// Old counters and timestamps outside the study day must not skew the time split.
db.run('UPDATE review SET id = 42 WHERE cardId = 22');
db.run('UPDATE review SET id = ? WHERE day = ?', [at(24,7), today-1]);
assert.deepEqual(all().days, result.days);
assert.deepEqual(all().timed, {total:2,misses:1});
// Partly missing dates must not move a morning failure to its evening retry.
db.run('ALTER TABLE review ADD COLUMN created INTEGER');
db.run('UPDATE review SET created=id WHERE id=?',[at(28,18)]);
db.run('UPDATE review SET created=? WHERE cardId=21',[at(30,8)]);
assert.deepEqual(all().times,[
  {total:0,misses:0}, {total:1,misses:1}, {total:1,misses:0}, {total:0,misses:0}
]);
db.run('UPDATE review SET id=43 WHERE id=?',[at(28,6)]);
assert.deepEqual(all().timed,{total:1,misses:0});
assert.deepEqual(all().days,result.days);
db.run('ALTER TABLE review ADD COLUMN reviewTime INTEGER');
db.run('UPDATE review SET reviewTime=? WHERE cardId=11 AND day=?',[at(28,8)/1000,today]);
assert.deepEqual(all().times[1],{total:1,misses:1});
db.close();
console.log('Daily and local-time review accuracy passed');
