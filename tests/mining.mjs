// Run with node tests/mining.mjs. Only synthetic words and cards.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../src/mining.js', import.meta.url), 'utf8');
const { indexWords, wordKey, recovered, matchesTracking, recordTracking, rememberPicker, cardStatus, shortlist } = runInNewContext(source + '\n({indexWords,wordKey,recovered,matchesTracking,recordTracking,rememberPicker,cardStatus,shortlist})', { performance, setTimeout });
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
  return {meta:{relations:JSON.stringify(links),suspended},info:level && {level,recent:'1111222222',rate:6}};
}
const session = {tracked, items:[
  card('hard',[fast(),fast(1),fast(1),late(),late()]),
  card('easy',[green(1),late(1),context()]),
  card('hard',[fast(),fast()]),
  card('hard',[paused(1),green()],true)
],fresh:[card(null,[fresh(1)])]};
const {result,totals} = await indexWords(session,()=>true);
assert.deepEqual({...totals},{all:8,mine:3,missing:1,target:1,context:1,watch:4,stable:1,reinforced:0,untrack:0});
assert.equal(result[0].reading,other()[1]);
const [ ,target,sentence ]=result;
assert.deepEqual([target.targets,target.links.length,target.red,target.contextRed],[1,2,1,1]);
assert.deepEqual([sentence.form,sentence.targets,sentence.links.length,sentence.contextRed],['遅い',1,2,1]);
assert.equal(result.at(-1).reading,'じょうず');
for (const why of ['Check sync','Few reviews','Suspended only','Sentence only']) {
  assert.ok(result.some(w=>w.reason===why),why);
}
assert.equal((await indexWords({...session,tracked:new Map()},()=>true)).totals.all,0);
// Boundary cases for a fixed snapshot time, independent of the test machine clock.
const now = Date.UTC(2026,11,23), day = 86400000;
const term = track('雨','あめ');
const older = card('hard',[term(1)]);
older.meta.created = now-35*day;
const newCard = (age, target=1) => {
  const item=card(null,[term(target)]);
  item.meta.created = now-age*day;
  return item;
};
async function rain(items,fresh=[]) {
  const one = new Map([[wordKey('雨','あめ'),['雨','あめ']]]);
  return (await indexWords({tracked:one,items,fresh},()=>true,now)).result[0];
}
const recent=await rain([older],[newCard(14)]);
assert.ok(recent.reinforced && !recent.mine);
assert.equal(recent.targets,2);
assert.equal(recent.misses,4);
assert.ok((await rain([older],[newCard(14.01)])).mine);
assert.ok((await rain([older],[newCard(-1)])).mine);
assert.ok((await rain([older],[newCard(1,0)])).mine);
assert.ok(!(await rain([],[newCard(0)])).reinforced);
const course=newCard(1);
course.meta.course=true;
assert.ok((await rain([older],[course])).mine);
const suspended=newCard(2);
suspended.meta.suspended=true;
assert.ok((await rain([older],[suspended])).mine);
const red=newCard(1);
red.info=older.info;
const relapse=await rain([older,red]);
assert.ok(relapse.reinforced && relapse.mine);

const trouble = card('hard',[fast(1)]);
trouble.info.rate=4;
const ranked=await indexWords({tracked,items:[trouble,card('hard',[late(1),green(1)]),card('easy',[green()])],fresh:[]},()=>true);
assert.deepEqual([...ranked.result].filter(w=>w.red).map(w=>w.form),['早い','遅い','上手']);
// A single extra miss shouldn't outrank a word with much less coverage.
// Count targets and sentence examples once each, never suspended cards.
const sparse=card('hard',[late(1)]);
sparse.info.rate=5;
const many=await indexWords({tracked,items:[trouble,sparse,card('easy',[fast(1)]),
    card('easy',[fast(),fast()]),card('easy',[late()],true)],fresh:[]},()=>true);
const hard=many.result.filter(w=>w.red);
assert.deepEqual([...hard].map(w=>[w.form,w.support,w.mine]),[['遅い',1,true],['早い',3,true]]);
for (const [recent,expected] of [['1222222222',true],['2222222222',true],['2222222212',false],
    ['222222222',false],['1122222222',false]]) {
  assert.equal(recovered({recent,rate:recent.split('2').length-1}),expected);
}
// Form + reading, not substring, part of speech or number of repetitions.
const checked=new Map([[wordKey('雨','あめ'),['雨','あめ']]]);
const linked=card('hard',[term(),term(1),term(),['雨','さめ','noun',1]]);
const match=(c,filter)=>matchesTracking(c,checked,filter);
assert.ok(match(linked,'any') && linked.words.target && !linked.words.sentence);
assert.equal(linked.words.hits.size,1);
assert.ok(!match(linked,'suggest'));
const otherReading=card('hard',[['雨','さめ','noun',1]]);
const phrase=card('hard',[fast(1),late()]);
assert.ok(!match(otherReading,'any') && match(otherReading,'suggest'));
assert.ok(match(phrase,'suggest') && !phrase.words.single);
const withoutLinks=card('hard',[]);
assert.ok(match(withoutLinks,'') && !match(withoutLinks,'suggest') && !match(withoutLinks,'any'));
for (const old of ['target','sentence','none','unknown']) {
  assert.ok(match(withoutLinks,old) && match(linked,old));
}
assert.ok(!match(card('easy',[fast(1)]),'suggest'));
assert.ok(!match(card('hard',[fast(1)],true),'suggest'));
const locked=card('hard',[fast(1)]);
locked.meta.available=false;
assert.ok(!match(locked,'suggest'));
const single=card('hard',[late(1)]);
assert.ok(match(single,'suggest') && single.words.single==='遅い');
const pending={tracked:checked,items:[phrase,single],fresh:[]};
recordTracking(pending,{dictForm:'遅い',secondary:'おそい'});
assert.ok(!match(phrase,'suggest') && match(phrase,'any') && phrase.words.sentence);
assert.ok(match(single,'any') && single.words.target);
assert.equal((await indexWords(pending,()=>true)).totals.target,1);

// A small allowance for 7/10 with a long failure history. No change to
// the red threshold, suspended/locked exclusions or the Tracked view.
function seven(no,recent='2212212221') {
  const item=card('medium',[fast(1)]);
  item.no=no;
  item.info.rate=recent.split('2').length-1;
  item.info.recent=recent;
  return item;
}
// Oldest first. A miss exactly five attempts ago qualifies, six does not.
for (const course of [false,true]) {
  for (const [no,recent,expected] of [
    [19,'2212212221',false], [20,'2212212221',true],
    [20,'1122212222',true], [20,'1122122222',false],
    [50,'1112222222',false], [50,'1222222221',false],
    [30,'22222221',false]
  ]) {
    const item=seven(no,recent);
    item.meta.course=course;
    assert.equal(match(item,'suggest'),expected,JSON.stringify({course,no,recent}));
  }
}
const extra=Array.from({length:100},(_,i)=>seven(20+i));
const pausedSeven=seven(40);
pausedSeven.meta.suspended=true;
assert.ok(!match(pausedSeven,'suggest'));
const already=seven(40);
already.meta.relations=linked.meta.relations;
assert.ok(!match(already,'suggest'));
const strict=Array.from({length:15},()=>card('hard',[fast(1)]));
const limited=shortlist([...extra,...strict]);
assert.equal(limited.length,25);
assert.ok(strict.every(item=>limited.includes(item)));
assert.ok(limited.filter(r=>r.info.level!=='hard').every(r=>r.no>=110));
assert.equal(shortlist(extra.slice(0,8)).length,8);

// The live picker can supply a missing sentence token on either kind
// of card. Count standalone kanji in the picker without inventing links.
for (const course of [false,true]) {
  const item=card('hard',course ? [fast(1)] : []);
  item.meta.course=course;
  const saved=item.meta.relations;
  const other=card('hard',[term(1)]);
  const session={items:[item,other],fresh:[],tracked:new Map()};
  const onCard={dictForm:'雨',secondary:'あめ',tracked:false};
  const kanji={dictForm:'早',secondary:'そう',individual:true,tracked:true};
  rememberPicker(session,item,[onCard,kanji]);
  assert.equal(cardStatus(item,session.tracked).hits.size,1);
  assert.ok(!matchesTracking(item,session.tracked,'suggest'));
  assert.ok(!matchesTracking(other,session.tracked,'any'));
  onCard.tracked=true;
  rememberPicker(session,item,[onCard,kanji]);
  rememberPicker(session,item,[onCard,kanji]);
  assert.equal(cardStatus(item,session.tracked).hits.size,2);
  assert.ok(matchesTracking(other,session.tracked,'any'));
  const {result}=await indexWords(session,()=>true);
  assert.equal(result.find(w=>w.form==='雨').links.length,2);
  assert.equal(result.find(w=>w.form==='早').links.length,0);
  assert.equal(item.meta.relations,saved);
  // A subsequent live read can correct a stale tracked flag too.
  onCard.tracked=kanji.tracked=false;
  rememberPicker(session,item,[onCard,kanji]);
  assert.equal(cardStatus(item,session.tracked).hits.size,0);
  assert.ok(matchesTracking(other,session.tracked,'suggest'));
}

// The live target can already exist as a sentence mention. Keep readings distinct.
for (const course of [false,true]) {
  const item=card('hard',[green(),other()]);
  item.meta.course=course;
  const saved=item.meta.relations;
  const session={items:[item],fresh:[],tracked:new Map(tracked)};
  session.mining=await indexWords(session,()=>true);
  assert.equal(session.mining.totals.context,2);
  const word={dictForm:'上手',secondary:'じょうず',target:true,tracked:true};
  rememberPicker(session,item,[word]);
  assert.equal(session.mining,null);
  const updated=session.mining=await indexWords(session,()=>true);
  assert.equal(updated.totals.context,1);
  assert.equal(updated.totals.target,1);
  assert.equal(updated.result.find(w=>w.red).reading,'じょうず');
  rememberPicker(session,item,[word,{...word,target:false}]);
  assert.equal(session.mining,updated);
  assert.equal(JSON.parse(item.verified).length,2);
  assert.equal(item.meta.relations,saved);
}

const mastered=card('easy',[term(1)]);
mastered.meta.created=now-60*day;
mastered.info={level:'easy',rate:9,recent:'2122222222'};
assert.ok((await rain([mastered])).untrack);
assert.ok(!(await rain([mastered,card('hard',[term()])])).untrack);
assert.ok(!(await rain([mastered,card('easy',[term(1)])])).untrack);
assert.ok(!(await rain([mastered],[newCard(1)])).untrack);
assert.ok(!(await rain([card('easy',[term()])])).untrack);
const justAdded=newCard(3);
justAdded.info=mastered.info;
assert.ok(!(await rain([mastered,justAdded])).untrack);
// An incremental removal should agree with a full rebuild on both deck types.
for (const course of [true,false]) {
  const same=card('easy',[green(1),other()]);
  same.meta.course=course;
  same.info=mastered.info;
  const data={tracked:new Map(tracked),items:[same,card('hard',[fast(1),late()])],fresh:[]};
  data.mining=await indexWords(data,()=>true,now);
  assert.equal(data.mining.totals.untrack,1);
  const original=data.mining;
  for (const [dictForm,secondary] of [['上手','じょうず'],['遅い','おそい'],['早い','はやい'],['新しい','あたらしい']]) {
    const removal={dictForm,secondary,tracked:false};
    recordTracking(data,removal);
    recordTracking(data,removal);
    assert.equal(data.mining,original);
    const rebuilt=await indexWords({...data,items:data.items.map(({meta,info})=>({meta,info}))},()=>true,now);
    assert.deepEqual(original.totals,rebuilt.totals);
    const names=list=>list.result.map(w=>wordKey(w.form,w.reading));
    assert.deepEqual(names(original),names(rebuilt));
  }
  assert.equal(original.totals.untrack,0);
  assert.equal(cardStatus(same,data.tracked).hits.size,1);
  assert.ok(cardStatus(same,data.tracked).hits.has(wordKey('上手','かみて')));
  assert.ok(!cardStatus(same,data.tracked).target);
}
console.log('Mining, recovery, tracking filters, removals and suggestions passed.');
