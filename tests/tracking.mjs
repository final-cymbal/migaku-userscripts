// Run with node tests/tracking.mjs. Uses only synthetic word-list entries.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../tools/tracking.js',import.meta.url),'utf8');
const navigator = {onLine:true};
const {add,resolve,untrackSaved} = runInNewContext(source+'\ntrackingWords()', {setTimeout,clearTimeout,navigator});
const raw = add('生','なま','');
const life = add('生','せい','noun');
const step = add('歩','ほ','noun',{individual:true});
const tracked = new Set([raw.secondary,life.secondary,step.secondary]);
let syncs=0, failStep=true;
const writes=[];
const api={
  WordListMgr_getMany:({words})=>words.map(w=>({
    ...w,partOfSpeech:'noun',tracked:tracked.has(w.secondary)
  })).reverse(),
  WordListMgr_setTracked(w) {
    writes.push([w.secondary,w.partOfSpeech,w.tracked]);
    if (w.secondary==='ほ' && failStep) throw Error('failed save');
    if (w.tracked) tracked.add(w.secondary);
    else tracked.delete(w.secondary);
  },
  Syncer_pushSync() { syncs++; return true; }
};
const valid=()=>true;
const apply=(entries,state=false,check=valid)=>resolve(api,{change:{entries,tracked:state}},check);
const count=async()=> (await resolve(api,{summary:true},valid)).count;
assert.equal(await count(),3);
for (const invalid of [raw,{...step,individual:false},{...life,secondary:'しょう'}]) {
  assert.ok((await apply([raw,invalid])).error);
}
let current=true;
assert.ok((await apply([raw],false,()=>{const was=current;current=false;return was;})).error);
assert.equal(writes.length,0);

const partial=await apply([raw,step]);
assert.ok(partial.error);
assert.deepEqual([...partial.flags],[false,true]);
assert.deepEqual(writes,[['なま','noun',false],['ほ','noun',false]]);
assert.equal(syncs,1);
failStep=false;
assert.ok((await apply([raw,step])).ok);
assert.deepEqual([...tracked],['せい']);
assert.equal(await count(),1);
assert.ok((await apply([raw,step])).ok);
assert.equal(writes.length,3);
assert.equal(syncs,2);
assert.ok((await apply([step],true)).ok);
assert.equal(await count(),2);
assert.ok((await apply([life,step])).ok);
assert.equal(await count(),0);
assert.equal(syncs,4);
// The Tracked view can remove an exact WordList entry without a card or parser.
const chosen={dictForm:'生',secondary:'なま',partOfSpeech:''};
tracked.add('なま');
tracked.add('せい');
const before=writes.length;
assert.ok((await untrackSaved(api,chosen,()=>false)).error);
for (const records of [[],[life],[{...chosen,tracked:true,language:'zh'}],
    [{...chosen,tracked:true},{...chosen,tracked:false}]]) {
  const mock={...api,WordListMgr_getMany:()=>records};
  await assert.rejects(untrackSaved(mock,chosen,valid));
}
assert.equal(writes.length,before);
const rejected=await untrackSaved({...api,WordListMgr_setTracked:()=>true},chosen,valid);
assert.ok(rejected.error && !rejected.ok);
const local=await untrackSaved({...api,Syncer_pushSync:()=>false},chosen,valid);
assert.ok(local.ok && local.syncPending);
assert.deepEqual(writes.at(-1),['なま','noun',false]);
assert.deepEqual([...tracked],['せい']);
assert.ok((await untrackSaved(api,chosen,valid)).ok);
assert.equal(writes.length,before+1);
navigator.onLine=false;
const syncsBefore=syncs;
const offline=await apply([step],true);
assert.ok(offline.ok && offline.syncPending && tracked.has('ほ'));
assert.equal(syncs,syncsBefore);
assert.equal(await count(),2);
assert.equal(syncs,syncsBefore);
console.log('Tracking checks passed for exact readings, kanji, stale cards, partial saves, untracking and retries.');
