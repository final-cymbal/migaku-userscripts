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
  assert.deepEqual((await read(db,false)).rows,[result.rows[0].slice(0,6)]);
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
        CREATE TABLE extra(data BLOB);
        INSERT INTO extra VALUES(randomblob(131072));
    """)
    db.close()
    subprocess.run(['node', '-e', test, str(file)], cwd=root, check=True)
