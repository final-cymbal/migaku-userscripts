// Run with node tests/mining.mjs. Only synthetic words and cards.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../src/mining.js', import.meta.url), 'utf8');
const { indexWords, wordKey } = runInNewContext(source + '\n({indexWords,wordKey})', { performance, setTimeout });
const tracked = new Map();
function track(form, reading, hasCard = 0) {
  tracked.set(wordKey(form,reading),[form,reading,hasCard]);
  return (target=0) => [form,reading,'noun',target];
}
const fast = track('早い','はやい'), late = track('遅い','おそい');
const green = track('上手','じょうず'), other = track('上手','かみて');
const fresh = track('新しい','あたらしい'), paused = track('休む','やすむ');
const context = track('通り','とおり');
track('同期','どうき',1);
track('上手','じょうず');
function card(level, links, suspended=false) {
  return {meta:{relations:JSON.stringify(links),suspended},info:level && {level}};
}
const session = {tracked, items:[
  card('hard',[fast(),fast(1),fast(1),late(),late()]),
  card('easy',[green(1),late(1),context()]),
  card('hard',[fast(),fast()]),
  card('hard',[paused(1),green()],true)
],fresh:[card(null,[fresh(1)])]};
const {result,totals} = await indexWords(session,()=>true);
assert.deepEqual({...totals},{all:8,mine:3,missing:1,target:1,context:1,watch:4,stable:1});
assert.equal(result[0].reading,other()[1]);
const [ ,target,sentence ]=result;
assert.deepEqual([target.targets,target.links.length,target.red,target.contextRed],[1,2,1,1]);
assert.deepEqual([sentence.form,sentence.targets,sentence.links.length,sentence.contextRed],['遅い',1,2,1]);
assert.equal(result.at(-1).reading,'じょうず');
for (const why of ['Check sync','Few reviews','Suspended only','Sentence only']) {
  assert.ok(result.some(w=>w.reason===why),why);
}
assert.equal((await indexWords({...session,tracked:new Map()},()=>true)).totals.all,0);
console.log('Tracked word counts and priority checks passed.');
