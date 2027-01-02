// SPDX-License-Identifier: GPL-3.0-only
// Shared by Card Badge and PopupExtended. Each installed userscript works on its own.
// These helpers run inside the Study page, using only Migaku's own Japanese word list.
function trackingWords() {
  const words = [], seen = new Map();
  const japanese = /[\p{Unified_Ideograph}\p{Script=Hiragana}\p{Script=Katakana}]/u;
  const clean = s=>typeof s==='string' ? s.trim() : '';
  const identity = w=>JSON.stringify([w.dictForm.toLowerCase(),w.secondary]);
  function add(dictForm,secondary,partOfSpeech,flags={}) {
    const word = {dictForm:clean(dictForm),secondary:clean(secondary),partOfSpeech:clean(partOfSpeech),...flags};
    if (!japanese.test(word.dictForm) || word.dictForm.length>64 || word.secondary.length>128) return;
    const key = identity(word);
    if (seen.has(key)) {
      const old=seen.get(key);
      if (flags.target) old.target=true;
      if (!old.partOfSpeech && word.partOfSpeech) old.partOfSpeech=word.partOfSpeech;
      return old;
    }
    if (words.length>=96) return;
    seen.set(key,word);
    words.push(word);
    return word;
  }
  async function parse(api,lines,individual=false,target=false) {
    if (!lines.length) return true;
    if (!api) return false;
    try {
      const groups = await api.EnhancedTokenProcessor_getEnhancedTokenMany({
        lang:'ja',texts:lines,config:{cnCharPref:null}
      });
      for (const [i,tokens] of groups.entries()) {
        for (const token of tokens) {
          const wi=token.wordInfo, term=token.tokenData?.terms?.[0];
          const form=wi?.dictForm || term?.term;
          // Never use a compound's tracking flag or reading for one of its characters.
          if (individual && form!==lines[i]) continue;
          add(form,wi?.secondary ?? term?.reading,wi?.partOfSpeech ?? term?.pos,{individual,target});
        }
      }
      return true;
    } catch { return false; } // Rendered tokens remain usable in the picker.
  }
  async function individuals(api) {
    const kanji = new Set();
    for (const w of words) {
      for (const ch of w.dictForm.match(/\p{Unified_Ideograph}/gu) || []) kanji.add(ch);
    }
    for (const w of words) kanji.delete(w.dictForm);
    return parse(api,[...kanji].slice(0,32),true);
  }
  // Rendered data-mgk-tracking and the parser's wordInfo can both predate
  // the last save. Always read the current database, including on reopen.
  // Japanese entries are distinguished by dictionary form and reading.
  function entry({dictForm,secondary,partOfSpeech}) { return {dictForm,secondary,partOfSpeech}; }
  async function readFlags(api,list) {
    const records=await api.WordListMgr_getMany({lang:'ja',words:list.map(entry)});
    if (!Array.isArray(records)) throw new Error('Missing word list');
    const byKey=new Map();
    for (const record of records) {
      if (!record || typeof record.dictForm!=='string' || typeof record.secondary!=='string' ||
          (record.language && record.language!=='ja') || typeof record.tracked!=='boolean') continue;
      const key=identity(record);
      if (byKey.has(key) && byKey.get(key).tracked!==record.tracked) throw new Error('Conflicting tracking flags');
      byKey.set(key,record);
    }
    for (const w of list) {
      const key=identity(w);
      if (!byKey.has(key)) throw new Error('Missing word');
      w.tracked=byKey.get(key).tracked;
    }
    return byKey;
  }
  async function resolve(api, input, valid, paint=()=>{}) {
    const changed = {error:'The card has changed. Open the picker again.'};
    if (!valid()) return changed;
    if (!input.change) {
      try { await readFlags(api,words); }
      catch { return {error:'Could not read tracking from Migaku. Reopen Track after Migaku has loaded.'}; }
      if (!valid()) return changed;
      if (input.summary) return {count:words.filter(w=>w.tracked).length};
      paint();
      return {words};
    }
    // Resolve the entire selection against the card again before any write.
    // Use explicit states so that a retry cannot re-track a removed word.
    const {entries,tracked}=input.change;
    if (typeof tracked!=='boolean' || !Array.isArray(entries) || !entries.length ||
        entries.length>words.length || (tracked && entries.length!==1)) return changed;
    const matches=entries.map(item=>seen.get(identity(item)));
    if (new Set(matches).size!==matches.length || matches.some((w,i)=>!w ||
        w.dictForm!==entries[i].dictForm || w.partOfSpeech!==entries[i].partOfSpeech ||
        !!w.individual!==!!entries[i].individual)) return changed;
    return save(api,matches,tracked,valid,paint,changed);
  }
  // Tracked rows come from WordList itself and may have no card or Japanese tokens.
  // Keep the saved spelling and reading, and require a matching live entry.
  async function untrackSaved(api,word,valid) {
    const changed={error:'Reopen Tracked and refresh your word list.'};
    if (!valid() || !clean(word?.dictForm) || typeof word.secondary!=='string') return changed;
    return save(api,[entry(word)],false,valid,()=>{},changed);
  }
  async function save(api,matches,tracked,valid,paint,changed) {
    const current=await readFlags(api,matches);
    if (!valid()) return changed;
    const edits=matches.filter(w=>w.tracked!==tracked);
    if (!edits.length) { paint(); return {ok:true}; }
    for (const word of edits) {
      if (!valid()) return changed;
      try {
        // A rendered Study token can omit the saved word's part of speech.
        const data=entry(word);
        if (!tracked) data.partOfSpeech=clean(current.get(identity(word)).partOfSpeech) || clean(data.partOfSpeech);
        const saved=await api.WordListMgr_setTracked({...data,language:'ja',tracked});
        if (saved===false || saved?.isSuccess===false) break;
      } catch { break; } // Read back any completed changes, including partial saves.
    }

    // Follow Migaku's own dictionary action. Give offline devices a bounded
    // wait, and report a local save separately from a completed sync.
    let timer, syncPending=true;
    if (globalThis.navigator?.onLine !== false) {
      try {
        const result = await Promise.race([
          api.Syncer_pushSync(),
          new Promise(resolve=>{timer=setTimeout(()=>resolve(false),3000);})
        ]);
        syncPending = result===false || result?.isSuccess===false;
      } catch { /* A local read still tells us if Migaku saved the change. */ }
      finally { clearTimeout(timer); }
    }
    await readFlags(api,matches);
    if (!valid()) return changed;
    paint();
    const flags=matches.map(w=>w.tracked);
    if (flags.some(flag=>flag!==tracked)) return {flags,error:tracked
      ? 'Migaku still lists this word as untracked. Reopen Track after syncing.'
      : 'Some entries are still tracked. Tap Done to retry or tap them to keep them.'};
    return {ok:true,syncPending};
  }
  return {words,add,parse,individuals,resolve,untrackSaved};
}

// Card Details uses a route for mined cards and a Collection overlay for
// courses. Both scripts share a single row outside the click-to-flip area.
function detailFields() {
  const selector=/^\/card\/-?\d+\/?$/.test(location.pathname) ? '.CardDetailsContent__fields' :
    /^\/collection(?:\/|$)/.test(location.pathname) ? '.CourseCardPage .CourseStudyCard__fields' : '';
  if (!selector) return;
  const nodes=document.querySelectorAll(selector);
  if (nodes.length===1 && nodes[0].getClientRects().length) return nodes[0];
}

function detailBar(fields) {
  let row=fields.previousElementSibling;
  if (!row?.hasAttribute('data-mgk-card-tools')) {
    row=document.createElement('div');
    row.setAttribute('data-mgk-card-tools','');
    row.style.cssText='display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px;padding:12px clamp(4px,2vw,16px) 0';
    fields.before(row);
  }
  return row;
}

// Run in Migaku's page context. Never use a previous Study card on these routes.
function detailCard() {
  const path=location.pathname;
  const match=path.match(/^\/card\/(-?\d+)\/?$/);
  const fields=detailFields();
  if (!fields) return;
  const list=document.getElementById('app')?.__vue_app__?.config?.globalProperties?.$pinia?._s?.get('list');
  const current=list?.currentCardDetail;
  const id=Number(match ? match[1] : current?.cardId);
  const deck=Number(match ? new URLSearchParams(location.search).get('deckId') : current?.deckId);
  if (!id || !Number.isSafeInteger(id) || !deck || !Number.isSafeInteger(deck)) return;
  return {id,deck,course:!match,fields};
}

// A card may keep the other side in the layout with an invisible parent.
// Count and offer only words on the visible side, including on Academy flips.
function visibleStudyText(el) {
  if (el.closest('rt,rp,button,script,style,[hidden],[aria-hidden=true]')) return false;
  if (el.checkVisibility) return el.checkVisibility({checkOpacity:true,checkVisibilityCSS:true});
  if (!el.getClientRects().length || getComputedStyle(el).visibility!=='visible') return false;
  for (let node=el;node;node=node.parentElement) if (getComputedStyle(node).opacity==='0') return false;
  return true;
}

function wordRequest(action,data,signal,timeout=10000) {
  return new Promise(resolve=>{
    const channel=document.createElement('script');
    channel.dataset.selection=JSON.stringify(data);
    let timer;
    function finish(result) {
      clearTimeout(timer);
      signal?.removeEventListener('abort',cancel);
      resolve(result);
    }
    function cancel() {
      channel.dataset.cancel='yes';
      finish({error:'Request cancelled.'});
    }
    if (signal?.aborted) return cancel();
    signal?.addEventListener('abort',cancel,{once:true});
    timer=setTimeout(()=>{
      channel.dataset.cancel='yes';
      finish({error:'Migaku did not respond. Check the word in Migaku before retrying.'});
    },timeout);
    channel.addEventListener('mpkt-words',event=>{
      try { finish(JSON.parse(event.detail)); }
      catch { finish({error:'Could not read the card.'}); }
    },{once:true});
    try {
      channel.textContent='(()=>{'+studyModule.toString()+';'+trackingWords.toString()+';'+visibleStudyText.toString()+
        (data.detail ? ';'+detailFields.toString()+';'+detailCard.toString() : '')+
        ';('+action.toString()+')(document.currentScript)})()';
      document.head.append(channel);
    } catch { finish({error:'Could not connect to Migaku.'}); }
    finally { channel.remove(); }
  });
}

// Use identical controls, selection and confirmation rules in both pickers.
function makeWordPicker(root) {
  function createElement(tag,cls,text) {
    const el=document.createElement(tag);
    if (cls) el.className=cls;
    if (text!==undefined) el.textContent=text;
    return el;
  }
  root.append(createElement('style','',`
    :host{all:initial;font:15px/1.5 system-ui,sans-serif;color:#f7f6ff;color-scheme:dark}
    *{box-sizing:border-box}
    button{cursor:pointer;touch-action:manipulation;font:600 14px/1.35 system-ui;color:inherit;
      border:1px solid #ffffff25;background:#35335e;border-radius:14px;padding:10px 14px;min-height:42px}
    button:disabled{opacity:.55}
    button:active{background:#565390}
    dialog{color:#f8f7ff;background:#1f2046;border:1px solid #ffffff30;border-radius:22px;
      margin:auto;width:min(460px,95vw);max-height:86dvh;overflow:auto;overscroll-behavior:contain;
      padding:0 16px 18px;font:15px/1.5 system-ui,sans-serif;box-shadow:0 16px 60px #0006}
    dialog::backdrop{background:#09031b9c}
    header{position:sticky;top:0;display:flex;align-items:center;gap:10px;background:#1f2046;
      padding:14px 0;z-index:1;border-bottom:1px solid #ffffff20}
    strong{font-size:17px;flex:1}
    #choices{display:flex;flex-wrap:wrap;gap:7px;margin:12px 0}
    #choices button{font-size:17px;font-weight:500;max-width:100%;overflow-wrap:anywhere}
    #choices small{display:block;color:#cccae5;font-size:13px}
    #choices [aria-pressed=true],#confirm{background:#8ee9d3;color:#121136}
    #choices [aria-pressed=true] small{color:inherit}
    #choices .section{flex-basis:100%;margin:6px 0 2px;color:#c7c5e1;font:600 13px system-ui}
    #choices button[data-tracked=true]{background:#163f46;color:#d4fff0;border-color:#469f91;opacity:1}
    #choices button[data-tracked=remove]{background:#472739;color:#ffe1e7;border-color:#ea879c}
    #choices button[data-tracked=remove] .flag{color:#ffb5c3}
    header button{white-space:nowrap}
    #choices button[data-tracked=true] small{color:#b2e9db}
    #choices button .flag{font-weight:650;font-size:12px;color:#82ecd0;margin-top:3px}
    #choices button:focus-visible,#actions button:focus-visible{outline:2px solid #a9a0ff;outline-offset:2px}
    #choices button:not(:disabled):hover{border-color:#b3abe4}
    dialog[data-track=true] #body:not(:empty){position:sticky;bottom:0;padding:12px 0 4px;background:#1f2046;border-top:1px solid #ffffff20}
    #confirm{width:100%;font-size:16px}
    @media(min-width:760px){
      dialog{width:min(650px,86vw);padding:0 22px 22px}
    }
    #body{height:auto;max-height:none;overflow:visible;padding:2px 0}
    #status{color:#cbcbe3;font-size:14px;white-space:pre-line}
    #body .MPKT__edit{font-size:14px}
    #actions[hidden],[hidden]{display:none!important}
    #sentence{margin:14px 0 0;white-space:pre-line;overflow-wrap:anywhere;line-height:1.55;font-size:17px}
  `));
  const dialog = createElement('dialog');
  const header = createElement('header'), title = createElement('strong');
  const status = createElement('p'), choices = createElement('div'), body = createElement('div');
  choices.id='choices'; body.id='body'; status.id='status';
  status.setAttribute('role','status');
  title.id='title'; dialog.setAttribute('aria-labelledby','title');
  const button = (parent,text,fn) => {
    const b = createElement('button','',text);
    b.type='button';
    b.onclick = e => { if (e.isTrusted) fn(b); };
    parent.append(b);
    return b;
  };
  header.append(title);
  let finish;
  const done = button(header,'Done',()=>finish ? finish() : dialog.close());
  dialog.oncancel = event => { if (done.disabled) event.preventDefault(); };
  const sentence=createElement('div');
  sentence.id='sentence'; sentence.hidden=true;
  dialog.append(header,sentence,status,choices,body);
  root.append(dialog);
  for (const kind of ['keydown','keyup','keypress','pointerdown','click','touchstart','touchend']) {
    root.addEventListener(kind,e=>e.stopPropagation());
  }
  dialog.addEventListener('close',()=>{
    finish=null;
    done.textContent='Done';
    done.disabled=false;
    body.replaceChildren(); choices.replaceChildren(); status.textContent='';
    sentence.hidden=true; sentence.textContent='';
  });
  function showTracking(options,valid,save,onCount=()=>{},manual=false) {
    const update=()=>onCount(options.filter(w=>w.tracked).length);
    update();
    if (!options.length) {
      status.textContent='No dictionary words found here.';
      return;
    }
    // Tapping a checked entry stages a removal. Only Done commits it.
    const removals=new Map();
    const hint=()=>options.some(w=>w.tracked)
      ? 'Tap ✓ to mark for removal. Tap again to undo.'
      : 'Choose a word or kanji to track.';
    const updateDone=()=>{ done.textContent=removals.size ? 'Done ('+removals.size+')' : 'Done'; };
    status.textContent=hint();
    let pending=false, selection=0;
    function showTracked(btn,remove=false) {
      btn.dataset.tracked=remove?'remove':'true';
      btn.setAttribute('aria-pressed',String(!remove));
      const flag=btn.querySelector('.flag') || createElement('small','flag');
      flag.textContent=remove?'− Untrack':'✓ Tracked';
      if (!flag.parentNode) btn.append(flag);
    }
    finish=async()=>{
      if (pending) return;
      if (!removals.size || !valid()) return dialog.close();
      ++selection;
      body.replaceChildren();
      pending=done.disabled=true;
      status.textContent='Updating tracking in Migaku…';
      const entries=[...removals.keys()];
      const answer=await save({entries,tracked:false});
      pending=false;
      if (!valid()) return;
      done.disabled=false;
      entries.forEach((word,i)=>{
        if (!answer.ok && answer.flags?.[i]!==false) return;
        const btn=removals.get(word);
        word.tracked=false;
        removals.delete(word);
        delete btn.dataset.tracked;
        btn.querySelector('.flag')?.remove();
      });
      updateDone();
      update();
      if (answer.ok && !answer.syncPending) return dialog.close();
      status.textContent=answer.ok ? 'Untracked on this device. Sync is pending.' :
        answer.error || 'Could not verify tracking. Reopen Track to check.';
      dialog.scrollTop=0;
    };
    function select(word,btn) {
      if (!valid() || pending) return;
      const token = ++selection;
      const {dictForm,secondary} = word;
      for (const b of choices.querySelectorAll('button:not([data-tracked])'))
        b.setAttribute('aria-pressed',String(b===btn));
      body.replaceChildren();
      const label = dictForm + (secondary && secondary!==dictForm ? ' · ' + secondary : '');
      if (word.tracked) {
        if (!removals.delete(word)) removals.set(word,btn);
        showTracked(btn,removals.has(word));
        updateDone();
        status.textContent=removals.size ? 'Done will untrack the marked entries in Migaku. Tap again to undo.' : hint();
        return;
      }
      status.textContent = 'Track ' + label + ' in Migaku?';
      const confirm = button(body,'Track ' + label,async b=>{
        if (!valid() || pending || token!==selection) return;
        pending=done.disabled=b.disabled=true;
        b.textContent='Saving ' + dictForm + '…';
        status.textContent='Checking Migaku’s word list…';
        const answer = await save({entries:[word],tracked:true});
        pending=false;
        if (!valid()) return;
        done.disabled=false;
        if (token!==selection) return;
        body.replaceChildren();
        if (answer.ok) {
          word.tracked = true;
          showTracked(btn);
          update();
          status.textContent=answer.syncPending
            ? 'Tracked on this device · ' + label + '. Sync is still pending.'
            : '✓ Tracked · ' + label;
        } else {
          btn.setAttribute('aria-pressed','false');
          status.textContent=answer.error || 'Could not verify tracking. Reopen Track to check.';
        }
        if (dialog.scrollTop>0) dialog.scrollTop=0;
      });
      confirm.id='confirm';
    }
    // A missed sentence says nothing about which word was difficult.
    const words=options.filter(w=>!w.individual);
    const suggested=!manual && words.length===1 && words[0].target ? words[0] : null;
    let section;
    for (const word of options) {
      const group=word.individual ? 'Individual kanji' : word.target ? 'Target' : 'On this card';
      if (section!==group) {
        section=group;
        choices.append(createElement('div','section',section));
      }
      const b=button(choices,word.dictForm,btn=>select(word,btn));
      if (word.secondary && word.secondary!==word.dictForm) b.append(createElement('small','',word.secondary));
      if (word.tracked) showTracked(b);
      else if (word===suggested) select(word,b);
    }
  }
  return {dialog,title,sentence,status,choices,body,button,done,showTracking};
}

// Load just the selected card. Never infer a trackable word from its title or ID.
async function collectionWords(channel) {
  const reply=data=>channel.dispatchEvent(new CustomEvent('mpkt-words',{detail:JSON.stringify(data)}));
  const unavailable=why=>reply({error:'Card unavailable. '+why});
  try {
    const input=JSON.parse(channel.dataset.selection);
    const view=input.detail && detailCard();
    const {id,deck}=view || input;
    const {path}=input;
    const valid=()=>{
      if (channel.dataset.cancel || location.pathname!==path ||
          !document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected="ja"]')) return false;
      if (!input.detail) return /^\/collection(?:\/(?:deck|course)\/[^/]+)?\/?$/.test(path);
      const now=detailCard();
      return !!view && now?.id===id && now.deck===deck && now.fields===view.fields;
    };
    const app=document.getElementById('app')?.__vue_app__;
    if (!valid() || !app) return unavailable('Open Japanese Collection first.');
    if (!Number.isSafeInteger(id) || !id || !Number.isSafeInteger(deck)) return unavailable('Invalid card or deck ID.');
    const url=await studyModule();
    if (!url) return unavailable('Migaku’s card reader is still loading.');
    const {default:api}=await import(url);
    const user=app.config?.globalProperties?.$pinia?._s?.get('user');
    // A missing search result is inconclusive, including for mined cards.
    // Honor explicit locks and re-read the exact card before each save.
    let hit;
    try {
      const rows=await api.CardMgr_search({query:'',queryField:'',kind:'CARD_IDS',cardIds:[id],
        deckIds:[],typeIds:[],offset:0,limit:50,lang:'ja'});
      hit=rows?.find(r=>String(r.card?.cardId ?? r.card?.id)===String(id));
    } catch { /* Both deck types support direct lookup. */ }
    const c=hit?.card, course=hit ? hit.type==='CourseCard' : view?.course ?? input.course;
    const accessible=x=>x && !x.del && !x.seedDel && !x.isLocked &&
      (x.deckId==null || String(x.deckId)===String(deck)) && (!x.language || x.language==='ja');
    if (!valid()) return unavailable('Collection changed. Reopen Track.');
    if ((hit && (!accessible(c) || hit.isLocked)) || (course && !c?.isSample && user?.isFreeTrial))
      return unavailable('Migaku reports a locked, removed or moved card.');
    if ((view && course!==view.course) || (input.course && !course) || (hit && !course && hit.type!=='CustomCard'))
      return unavailable('The card type changed. Refresh Card stats.');

    // Exclude translations, notes, stories and media from the parser.
    const discard=['audio','video','images','svg','story','components','mnemonics','notes',
      'sentenceTranslation','literalTranslation','definitions','variants','charImage','fontImage','extraInfo'];
    let detail;
    try {
      detail=course ? await api.CardMgr_getCourseCard({id,x:true,discard}) : await api.CardMgr_get({id});
    } catch { return unavailable('Migaku could not read this card. Try opening its title.'); }
    if (!valid() || !detail || String(detail.id ?? detail.cardId)!==String(id))
      return unavailable('Migaku could not confirm the card ID.');
    if (!course && String(detail.deckId)!==String(deck))
      return unavailable('The deck no longer matches. Refresh Card stats.');
    if (!accessible(detail) || (course && !(detail.isLocked===false || detail.isLocked===0 || c?.isSample)))
      return unavailable('Migaku could not confirm access to this card.');
    function clean(raw) {
      if (typeof raw!=='string') return '';
      const tpl=document.createElement('template');
      tpl.innerHTML=raw.replace(/<br\s*\/?>|<\/(?:p|div|li)>/gi,' ');
      tpl.content.querySelectorAll('rt,rp,script,style,svg,iframe,object').forEach(n=>n.remove());
      return tpl.content.textContent.replace(/\[[^\]]*\]/g,'').replace(/\s+/gu,' ').trim().slice(0,1200);
    }
    const targets=new Set(), sentences=new Set();
    function collect(set,raw) {
      const value=clean(raw);
      if (/[\p{Unified_Ideograph}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(value)) set.add(value);
    }
    collect(targets,detail.targetWord || detail.char || c?.targetWord);
    collect(sentences,detail.sentence);
    if (!course && detail.fields) {
      let template=detail.cardType;
      const typeId=detail.typeId ?? detail.cardTypeId ?? c?.typeId;
      if (Array.isArray(detail.fields) && !template && typeId!=null) {
        try { template=await api.CardTypeMgr_get({id:typeId}); } catch { /* Word relations still work. */ }
      }
      for (const [key,field] of Object.entries(detail.fields)) {
        const spec=template?.fields?.[key];
        const labels=[key,...[spec,field].flatMap(f=>[f?.component,f?.name,f?.key,f?.type]),spec]
          .filter(x=>typeof x==='string').map(x=>x.toLowerCase().replace(/[\s_-]/g,''));
        const value=field?.value ?? field;
        if (labels.some(s=>/^(targetword|targetwords|word|vocabulary|単語|表現|zielwort)$/.test(s))) collect(targets,value);
        else if (labels.some(s=>/^(sentence|examplesentences?|context|sentencefield|例文|文|satz|beispielsatz)$/.test(s))) collect(sentences,value);
      }
    }
    if (!valid()) return unavailable('Collection changed. Reopen Track.');
    const {words,add,parse,individuals,resolve}=trackingWords();
    const relations=JSON.parse(input.relations || '[]');
    // Kanji Academy cards use char. Do not select a related compound in its place.
    const kanjiCard=course && detail.char && !detail.targetWord;
    // Keep the exact reading and part of speech when Migaku recorded a target.
    for (const [term,reading,pos,target] of relations) {
      if (target && !kanjiCard) add(term,reading,pos,{target:true});
    }
    if (!words.length && targets.size) await parse(api,[...targets],false,true);
    if (!sentences.size && !targets.size && !relations.length) collect(sentences,detail.primaryField || c?.primary || detail.title);
    await parse(api,[...sentences].slice(0,14));
    for (const [term,reading,pos,target] of relations) {
      if (!target && (reading || !words.some(w=>w.dictForm===term))) add(term,reading,pos);
    }
    if (view && !input.track) {
      // A raw phrase is safe for breakdown, never for a tracking save.
      for (const text of [...targets,...sentences]) {
        for (const [part] of text.matchAll(/\p{Unified_Ideograph}{1,10}/gu)) {
          if (!words.some(w=>w.dictForm.includes(part))) add(part,'','',{displayOnly:true});
        }
      }
      return reply({words});
    }
    if (!words.length) return reply({error:'No Japanese dictionary words found on this card.'});
    await individuals(api);
    const stamp=JSON.stringify([id,deck,course,[...targets],[...sentences]]);
    if (!valid() || (input.change && stamp!==input.stamp)) return unavailable('The card changed. Reopen Track.');
    const result=await resolve(api,{change:input.change},valid);
    reply(input.change ? result : {...result,id,deck,stamp,sentence:[...sentences].join('\n')});
  } catch { reply({error:'Could not verify this card or its tracking. Refresh Card stats and try again.'}); }
}
