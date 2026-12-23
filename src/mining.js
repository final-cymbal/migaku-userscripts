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

// Use the newest active custom target. An incidental sentence hit or first
// card alone cannot be evidence of an additional target card.
function rankWord(w,now) {
  let targets=0, green=0, early=false, oldest=Infinity, newest;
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
  w.mine=w.priority<3 && (!w.reinforced || w.reinforced.hard);
}

// Do the join only on opening Tracked. Yield between batches on slower phones.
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
      const hits = new Map();
      for (const [form,reading,,target] of JSON.parse(item.meta.relations)) {
        const word = words.get(wordKey(form,reading));
        if (word) hits.set(word,!!target || !!hits.get(word));
      }
      // A word repeated on one card counts once. A target takes precedence.
      for (const [word,target] of hits) {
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
  const totals = {all:result.length,mine:0,missing:0,target:0,context:0,watch:0,stable:0,reinforced:0};
  for (const w of result) {
    rankWord(w,now);
    if (w.mine) totals.mine++;
    if (w.reinforced) totals.reinforced++;
    totals[buckets[w.priority]]++;
  }
  result.sort((a,b)=>a.priority-b.priority || b.score-a.score || a.support-b.support ||
    b.red-a.red || b.contextRed-a.contextRed || a.form.localeCompare(b.form));
  return {result,totals};
}
