// SPDX-License-Identifier: GPL-3.0-only
const normalize = s => String(s).normalize('NFKC').toLowerCase();
// Match Migaku's tracked count by dictionary form and reading, across parts of speech.
const wordKey = (form,reading) => JSON.stringify([form,reading || '']);
const buckets = ['missing','target','context','watch','stable'];
const reasons = ['No card','Hard target','Hard sentence','Watch','Stable'];

const dayMs = 86400000;
const reinforceDays = 14;

function recovered(info) {
  return info.recent.length===10 && info.rate>=9 && info.recent.endsWith('222');
}

// Share the card-to-word join with the mining list. Parse links only for
// visible rows, a word filter or the full Tracked view. A target wins ties.
const noHits=new Map();
function cardWords(item,tracked) {
  if (!tracked || !item.meta.relations) return;
  if (item.words) return item.words;
  let hits;
  let first, single, mixed=false, target=false, sentence=false;
  for (const [form,reading,,isTarget] of JSON.parse(item.meta.relations)) {
    if (!form) continue;
    const key=wordKey(form,reading);
    first ??= key;
    if (key!==first) mixed=true;
    if (isTarget) single=form;
    if (tracked.has(key)) {
      hits ??= new Map();
      hits.set(key,!!isTarget || !!hits.get(key));
    }
  }
  if (!first) return;
  hits ??= noHits;
  for (const isTarget of hits.values()) {
    if (isTarget) target=true;
    else sentence=true;
  }
  return item.words={hits,target,sentence,single:!mixed && single || ''};
}

function suggestsTrack(item,words) {
  return !!words && !words.hits.size && item.info.level==='hard' &&
    !item.meta.suspended && item.meta.available!==false;
}

function matchesTracking(item,tracked,filter) {
  if (!filter || !tracked) return true;
  const words=cardWords(item,tracked);
  if (!words) return filter==='unknown';
  if (filter==='suggest') return suggestsTrack(item,words);
  if (filter==='any') return words.hits.size>0;
  if (filter==='none') return !words.hits.size;
  return filter==='target' ? words.target : filter==='sentence' && words.sentence;
}

// The picker verifies a save against the live word list. Invalidate matching
// rows only, without re-reading the database or losing the current filters.
function recordTracking(session,word) {
  const {dictForm,secondary}=word;
  const key=wordKey(dictForm,secondary);
  if (!session.tracked || session.tracked.has(key)) return;
  session.tracked.set(key,[dictForm,secondary]);
  const encoded=JSON.stringify(dictForm);
  for (const list of [session.items,session.fresh]) {
    for (const item of list) {
      if (item.words && item.meta.relations.includes(encoded)) item.words=null;
    }
  }
  session.mining=session.indexing=null;
}

// Use the newest active custom target. An incidental sentence hit or first
// card alone cannot be evidence of an additional target card.
function rankWord(w,now) {
  let targets=0, green=0, solid=true, early=false, oldest=Infinity, newest;
  w.support=0;
  w.misses=0;
  for (const link of w.links) {
    const {meta,info}=link.item;
    if (meta.suspended) continue;
    w.support++;
    const created=Number(meta.created);
    if (created>0 && created<=now) {
      oldest=Math.min(oldest,created);
      if (link.target && !meta.course && created>=now-reinforceDays*dayMs &&
          (!newest || newest.item.meta.created<created)) newest=link;
    }
    if (link.target) {
      targets++;
      if (info?.level==='easy') green++;
      if (!info || !recovered(info)) solid=false;
      if (!info || info.level==='neutral') early=true;
    }
    // Rank on the hardest relevant card. Repetition in long sentences
    // should never by itself inflate the number of misses.
    if (link.hard && link.target===(w.red>0)) {
      w.misses=Math.max(w.misses, info.recent.length-info.rate);
    }
  }
  // One failure on a card with many alternatives is weaker evidence for
  // mining yet another example. Never hide a word just for its card count.
  w.score=w.misses / Math.sqrt(w.support || 1);
  const stable=targets>0 && green===targets;
  w.priority = !w.links.length && !w.hasCard ? 0 : w.red ? 1 : w.contextRed ? 2 : stable ? 4 : 3;
  w.reason = reasons[w.priority];
  if (w.priority===3) w.reason = !w.links.length ? 'Check sync' : !w.support ? 'Suspended only' :
    !targets ? (w.targets ? 'Targets paused' : 'Sentence only') : early ? 'Few reviews' : 'Mixed results';
  if (newest && oldest<newest.item.meta.created) {
    w.reinforced=newest;
    w.added=newest.item.meta.created;
  }
  w.untrack=w.priority===4 && solid && !w.reinforced;
  w.mine=w.priority<3 && (!w.reinforced || w.reinforced.hard);
}

// Build the reverse index only on opening Tracked. Yield on slower phones.
// Card links come from the same snapshot as the grades, including new cards.
async function indexWords(session, isCurrent, now=Date.now()) {
  const words = new Map();
  for (const [key,[form,reading,hasCard]] of session.tracked) {
    words.set(key,{form,reading,hasCard,search:normalize(form+' '+reading),links:[],targets:0,red:0,contextRed:0});
  }
  let start = performance.now(), i = 0;
  for (const list of [session.items,session.fresh]) {
    if (!words.size) break;
    for (const item of list) {
      if (!item.meta.relations) continue;
      const linked=cardWords(item,session.tracked);
      if (!linked) continue;
      for (const [key,target] of linked.hits) {
        const word=words.get(key);
        if (!word) continue;
        const hard = !item.meta.suspended && item.info?.level==='hard';
        word.links.push({item,target,hard});
        if (target) word.targets++;
        if (hard && target) word.red++;
        if (hard && !target) word.contextRed++;
      }
      if (++i%64===0 && performance.now()-start>8) {
        await new Promise(resolve=>setTimeout(resolve,0));
        if (!isCurrent()) return;
        start=performance.now();
      }
    }
  }
  const result = Array.from(words.values());
  const totals = {all:result.length,mine:0,missing:0,target:0,context:0,watch:0,stable:0,reinforced:0,untrack:0};
  for (const w of result) {
    rankWord(w,now);
    if (w.mine) totals.mine++;
    if (w.reinforced) totals.reinforced++;
    if (w.untrack) totals.untrack++;
    totals[buckets[w.priority]]++;
  }
  result.sort((a,b)=>a.priority-b.priority || b.score-a.score || a.support-b.support ||
    b.red-a.red || b.contextRed-a.contextRed || a.form.localeCompare(b.form));
  return {result,totals};
}
