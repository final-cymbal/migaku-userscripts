// Run after tools/build.py. Only local fixtures, including a stalled userscript host.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read = file => readFileSync(new URL('../'+file,import.meta.url),'utf8');
const popup = read('MigakuPopupExtended.user.js');
const start = popup.indexOf('let cacheLoaded ='), end = popup.indexOf('function cleanText(',start);
assert.ok(start>0 && end>start);
const calls = [], timers = new Set(), navigator = {onLine:false};
const clock = {
  setTimeout(f) { timers.add(f); return f; },
  clearTimeout(f) { timers.delete(f); }
};
let cache = {犬:{character:'犬',meanings:['cached']}}, aborted = 0;
const reader = () => runInNewContext(popup.slice(start,end)+';fetchKanjiRows',{
  navigator, ...clock, memoryCache:new Map(), pendingRequests:new Map(), CACHE_KEY:'cache',
  _GM_getValue:()=>cache, _GM_setValue:(_,data)=>{ cache=data; },
  _GM_xmlhttpRequest:options=>{ calls.push(options); return {abort:()=>aborted++}; },
  readAcademy:()=>({entries:{猫:{character:'猫',story:'Saved'}}})
});
const rows = reader();
const [academy, cached, local, missing] = rows(['猫','犬','稼','龘']);
assert.equal(academy.story,'Saved');
assert.equal(cached.meanings[0],'cached');
assert.ok(local.bundled && local.meanings.includes('earn money') && local.kunReadings.includes('かせ.ぐ'));
assert.ok(missing.unavailable);
assert.equal(calls.length,0);

navigator.onLine = true;
const [slow, fast] = rows(['龘','食']);
assert.equal(slow.loading,rows(['龘'])[0].loading);
assert.equal(calls.length,1);
assert.ok(fast.bundled && fast.meanings.includes('eat'));
for (const fire of timers) fire();
assert.equal(await slow.loading,null);
assert.equal(aborted,1);
const result = {status:200,responseText:JSON.stringify({kanji:'龘',meanings:['demo']})};
calls[0].onload(result);
assert.equal(cache['龘'],undefined);
const retry = rows(['龘'])[0].loading;
calls[1].onload(result);
assert.equal((await retry).meanings[0],'demo');
assert.equal(timers.size,0);
navigator.onLine = false;
assert.equal(reader()(['龘'])[0].meanings[0],'demo');
assert.equal(calls.length,2);

// Resolve the original app build after resource entries disappear. An unknown
// build may only read the browser cache offline, with a bound on a stalled read.
const origin = 'https://study.migaku.com';
const loaded = origin+'/assets/ApiWeb-abc.js';
const document = {scripts:[{src:origin+'/assets/index-1.js'}],querySelectorAll:()=>[]};
let resources = [{name:loaded}];
const requests = [];
const studyModule = runInNewContext(read('tools/study-module.js')+';studyModule',{
  ...clock,navigator,document,location:{origin},URL,TextDecoder,AbortController,
  performance:{getEntriesByType:()=>resources},
  fetch:(url,options)=>{
    requests.push(options);
    if (!navigator.onLine) return Promise.resolve({ok:false});
    return new Promise((_,reject)=>options.signal.addEventListener('abort',()=>reject(Error('timeout'))));
  }
});
assert.equal(await studyModule(),loaded);
resources=[];
assert.equal(await studyModule(),loaded);
assert.equal(requests.length,0);
document.scripts[0].src=origin+'/assets/index-2.js';
assert.equal(await studyModule(),undefined);
assert.equal(requests[0].cache,'only-if-cached');
assert.equal(requests[0].mode,'same-origin');
navigator.onLine=true;
const hung=studyModule();
for (const fire of timers) fire();
assert.equal(await hung,undefined);
assert.ok(requests[1].signal.aborted);
assert.equal(timers.size,0);

// A cancelled or timed-out open must never touch data on a late success.
let open, closed = 0;
const snapshot=runInNewContext(read('tools/snapshot.js')+';readSnapshot',{
  ...clock, indexedDB:{open:()=>open={}},ArrayBuffer,Uint8Array
});
const session={};
const cancelled=snapshot(session);
session.cancel();
await assert.rejects(cancelled,/cancelled/);
const blocked=snapshot();
for (const fire of timers) fire();
await assert.rejects(blocked,/timeout/);
open.result={close:()=>closed++};
open.onsuccess();
assert.equal(closed,1);
assert.equal(timers.size,0);
console.log('Offline lookup, cache priority, stalled network, module discovery and cancelled snapshots passed.');
