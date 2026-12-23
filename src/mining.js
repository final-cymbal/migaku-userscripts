// SPDX-License-Identifier: GPL-3.0-only
const normalize = s => String(s).normalize('NFKC').toLowerCase();
// Match Migaku's tracked count by dictionary form and reading, across parts of speech.
const wordKey = (form,reading) => JSON.stringify([form,reading || '']);
const buckets = ['missing','target','context','watch','stable'];
const reasons = ['No card','Hard target','Hard sentence','Watch','Stable'];

// Do the join only on opening Tracked. Yield between batches on slower phones.
// Card links come from the same snapshot as the grades, including new cards.
async function indexWords(session, isCurrent) {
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
  const totals = {all:result.length,mine:0,missing:0,target:0,context:0,watch:0,stable:0};
  for (const w of result) {
    const current = w.links.filter(l=>l.target && !l.item.meta.suspended);
    const green = current.length && current.every(l=>l.item.info?.level==='easy');
    w.priority = !w.links.length && !w.hasCard ? 0 : w.red ? 1 : w.contextRed ? 2 : green ? 4 : 3;
    w.reason = reasons[w.priority];
    if (w.priority===3) w.reason = !w.links.length ? 'Check sync' : w.links.every(l=>l.item.meta.suspended) ? 'Suspended only' :
      !current.length ? (w.targets ? 'Targets paused' : 'Sentence only') :
      current.some(l=>!l.item.info || l.item.info.level==='neutral') ? 'Few reviews' : 'Mixed results';
    if (w.priority<3) totals.mine++;
    totals[buckets[w.priority]]++;
  }
  result.sort((a,b)=>a.priority-b.priority || b.red-a.red || b.contextRed-a.contextRed ||
    a.targets-b.targets || a.form.localeCompare(b.form));
  return {result,totals};
}
