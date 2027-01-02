// SPDX-License-Identifier: GPL-3.0-only
const normalize = s => String(s).normalize('NFKC').toLowerCase();
// Match Migaku's tracked count by dictionary form and reading, across parts of speech.
const wordKey = (form,reading) => JSON.stringify([String(form).trim().toLowerCase(),String(reading || '').trim()]);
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
  const data=item.verified || item.meta.relations;
  if (!tracked || !data) return;
  if (item.words) return item.words;
  let hits;
  let first, single, mixed=false, target=false, sentence=false;
  for (const [form,reading,,isTarget] of JSON.parse(data)) {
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

// The picker can verify extra words and standalone kanji that aren't
// saved as links. Keep those live counts local to this Card Stats session.
function rememberPicker(session,item,options) {
  // Keep the original snapshot separate. Picker additions are display
  // data and must never become inputs to a later tracking confirmation.
  const links=JSON.parse(item.verified || item.meta.relations || '[]');
  const byKey=new Map(links.map(link=>[wordKey(link[0],link[1]),link]));
  let changed=false;
  const live=new Map();
  const kanji=new Set();
  for (const word of options) {
    const {dictForm,secondary,partOfSpeech,target,individual,tracked}=word;
    const key=wordKey(dictForm,secondary);
    if (typeof tracked!=='boolean') continue;
    recordTracking(session,word);
    if (tracked && individual) kanji.add(key);
    if (tracked && (individual || !session.tracked)) live.set(key,!!target);
    if (individual) continue;
    const link=byKey.get(key);
    if (!link) {
      const added=[dictForm,secondary,partOfSpeech,Number(!!target)];
      links.push(added);
      byKey.set(key,added);
      changed=true;
    } else if (target && !link[3]) {
      // The snapshot sometimes lists the target only as a sentence token.
      // Upgrade the matching reading in this session without duplicating it.
      link[3]=1;
      changed=true;
    }
  }
  item.live=live;
  item.kanji=kanji;
  if (changed) {
    item.verified=JSON.stringify(links);
    item.words=null;
    session.mining=session.indexing=null;
  }
}

function cardStatus(item,tracked) {
  const links=cardWords(item,tracked);
  if (!item.live || (links && !item.live.size)) return links;
  const hits=new Map([...(links?.hits || []),...item.live]);
  return {hits,target:[...hits.values()].includes(true),sentence:[...hits.values()].includes(false)};
}

function borderline(item) {
  const {recent,rate}=item.info;
  return recent.length===10 && rate===7 && item.no>=20 && recent.slice(-5).includes('1');
}

// Apply the small extra allowance after deck, search and review filters,
// before the user's sort and pagination. Never displace a red card.
function shortlist(items) {
  const extra=items.filter(item=>item.info.level!=='hard');
  if (extra.length<=10) return items;
  extra.sort((a,b)=>b.no-a.no || b.last-a.last || a.id.localeCompare(b.id));
  const keep=new Set(extra.slice(0,10));
  return items.filter(item=>item.info.level==='hard' || keep.has(item));
}

function suggestsTrack(item,words) {
  return !!words && !words.hits.size && (item.info.level==='hard' || borderline(item)) &&
    !item.meta.suspended && item.meta.available!==false;
}

function matchesTracking(item,tracked,filter) {
  if (!tracked) return true;
  if (filter==='suggest') return suggestsTrack(item,cardStatus(item,tracked));
  if (filter==='any') return !!cardStatus(item,tracked)?.hits.size;
  return true;
}

// The picker checks the live word list on open and after a save. Invalidate matching
// rows only, without re-reading the database or losing the current filters.
function recordTracking(session,word) {
  const {dictForm,secondary}=word;
  const key=wordKey(dictForm,secondary);
  if (!session.tracked || session.tracked.has(key)===(word.tracked!==false)) return;
  const remove=word.tracked===false;
  if (remove) session.tracked.delete(key);
  else session.tracked.set(key,[dictForm,secondary,0,word.partOfSpeech]);
  const encoded=JSON.stringify(dictForm).toLowerCase();
  for (const list of [session.items,session.fresh]) {
    for (const item of list) {
      if (remove) {
        if (item.words?.hits.has(key)) item.words=null;
        item.live?.delete(key);
        item.kanji?.delete(key);
      } else if (item.words && (item.verified || item.meta.relations).toLowerCase().includes(encoded)) {
        item.words=null;
      }
    }
  }
  session.indexing=null;
  // Removing one word cannot affect the evidence or rank of any other word.
  if (remove && session.mining) {
    const {result,totals}=session.mining;
    const i=result.findIndex(w=>wordKey(w.form,w.reading)===key);
    if (i>=0) countWord(totals,result.splice(i,1)[0],-1);
  } else session.mining=null;
}

function countWord(totals,w,delta) {
  totals.all+=delta;
  if (w.mine) totals.mine+=delta;
  if (w.reinforced) totals.reinforced+=delta;
  if (w.untrack) totals.untrack+=delta;
  totals[buckets[w.priority]]+=delta;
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
      if (!item.meta.relations && !item.verified) continue;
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
  const totals = {all:0,mine:0,missing:0,target:0,context:0,watch:0,stable:0,reinforced:0,untrack:0};
  for (const w of result) {
    rankWord(w,now);
    countWord(totals,w,1);
  }
  result.sort((a,b)=>a.priority-b.priority || b.score-a.score || a.support-b.support ||
    b.red-a.red || b.contextRed-a.contextRed || a.form.localeCompare(b.form));
  return {result,totals};
}
