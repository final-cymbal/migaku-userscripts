"""Exercise the actual bundled worker with synthetic SQLite data. Python 3 and Node 20+."""
from pathlib import Path
import sqlite3
import subprocess
import tempfile

root = Path(__file__).resolve().parents[1]
test = r"""
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {gzipSync, deflateSync, gunzipSync} = require('node:zlib');
const source = fs.readFileSync('Migaku-Card-Badge.user.js','utf8');
const code = source.slice(source.indexOf('function workerMain()'),source.indexOf('async function embeddedSql()'));
const [,offset,hash,payload] = source.match(/return \{offset:(\d+), digest:"(\w+)", data:`([^`]+)`};/);
const pkg = gunzipSync(Buffer.from(payload,'base64'));
assert.equal(require('node:crypto').createHash('sha256').update(pkg).digest('hex'),hash);
const create = new Function('self',pkg.subarray(0,+offset).toString()+'\n;('+code.trim()+')();');
const wasmBinary = pkg.subarray(+offset);
async function read(bytes, collection=true) {
  let response;
  const worker = {postMessage: value => {response=value},close(){}};
  create(worker);
  await worker.onmessage({data:{bytes:new Uint8Array(bytes),wasmBinary,collection,lang:'ja'}});
  return response;
}
(async()=>{
  const db = fs.readFileSync(process.argv[1]);
  const pos = await read(fs.readFileSync(process.argv[2]));
  assert.deepEqual(pos.tracked,[['猫','ねこ',0,'noun'],['雨','あめ',0,null]]);
  const legacy = Buffer.from(db);
  legacy.writeUInt32BE(0,28); // Some SQLite writers omit the page count.
  const result = await read(db);
  assert.equal(result.localTitles,true);
  assert.deepEqual(result.rows[0].slice(0,6),['12',10,2,1,3,'221']);
  assert.equal(result.rows[0][6].created,1700000000000);
  assert.deepEqual(result.rows[0][6].fields,['店','みせ']);
  for (const data of [gzipSync(db),deflateSync(db),gzipSync(legacy)]) {
    assert.deepEqual(await read(data),result);
  }
  const mine = result.fresh.find(r=>r.id==='1700000001234').meta;
  const course = result.fresh.find(r=>r.id==='345').meta;
  assert.equal(mine.course,false);
  assert.equal(course.course,true);
  assert.deepEqual(JSON.parse(mine.relations),[['散歩','さんぽ','noun',1],['猫','ねこ','noun',0]]);
  assert.deepEqual(JSON.parse(course.relations),[['雨','あめ','noun',1]]);
  assert.deepEqual(result.tracked,[['猫','ねこ',0],['雨','あめ',0]]);
  const study=(await read(db,false)).rows;
  assert.deepEqual(study[0],result.rows[0].slice(0,6));
  assert.equal(study.length,3);
  assert.equal((await read(Buffer.from('invalid'))).error,'unpack');
  console.log('Snapshot checks passed.');
})().catch(err=>{console.error(err);process.exitCode=1});
"""

with tempfile.TemporaryDirectory() as folder:
    file = Path(folder) / 'fixture.sqlite'
    db = sqlite3.connect(file)
    db.executescript("""
        CREATE TABLE card(id INTEGER, deckId INTEGER, interval INTEGER, primaryField TEXT, secondaryField TEXT, created INTEGER, del INTEGER);
        CREATE TABLE deck(id INTEGER, name TEXT, lang TEXT, del INTEGER);
        CREATE TABLE review(id INTEGER, cardId INTEGER, day INTEGER, type INTEGER, del INTEGER);
        INSERT INTO deck VALUES (1,'Demo','ja',0);
        INSERT INTO card VALUES (12,1,10,'店','みせ',1700000000000,0);
        INSERT INTO review VALUES (3,12,3,1,0),(1,12,2,2,0),(2,12,3,2,0),(4,12,4,1,1);
        ALTER TABLE deck ADD COLUMN learningMaterialId INTEGER;
        ALTER TABLE card ADD COLUMN words TEXT;
        INSERT INTO deck VALUES (2,'Academy','ja',0,1234);
        INSERT INTO card VALUES (1700000001234,1,1,'散歩[さんぽ]','猫と散歩する。',1700000001234,0,
          '\x1f散歩|さんぽ|noun\x1f猫◴ねこ◴noun\x1f猫|ねこ|noun\x1fbad\x1f');
        INSERT INTO card VALUES(345,2,1,'雨','あめ',1,0,'');
        CREATE TABLE CardWordRelation(cardId INTEGER,dictForm TEXT,secondary TEXT,partOfSpeech TEXT,
          isTargetWord INTEGER,language TEXT,del INTEGER,seedDel INTEGER);
        INSERT INTO CardWordRelation VALUES (345,'雨','あめ','noun',1,'ja',0,0),
          (345,'消去','しょうきょ','noun',0,'ja',1,0),(345,'猫','ねこ','noun',0,'ja',0,1),
          (345,'雨','yu','noun',0,'zh',0,0);
        CREATE TABLE WordList(dictForm TEXT,secondary TEXT,language TEXT,del INTEGER,tracked INTEGER);
        INSERT INTO WordList VALUES ('猫','ねこ','ja',0,1),('雨','あめ','ja',0,1),
          ('散歩','さんぽ','ja',0,0),('消去','しょうきょ','ja',1,1);
        CREATE TABLE extra(data BLOB);
        INSERT INTO extra VALUES(randomblob(131072));
    """)
    with_pos = Path(folder) / 'wordlist.sqlite'
    with sqlite3.connect(with_pos) as enriched:
        db.backup(enriched)
        enriched.executescript("""
            ALTER TABLE WordList ADD COLUMN partOfSpeech TEXT DEFAULT 'noun';
            INSERT INTO WordList VALUES ('雨','あめ','ja',0,1,'other');
        """)
    enriched.close()
    db.close()
    subprocess.run(['node', '-e', test, str(file), str(with_pos)], cwd=root, check=True)
