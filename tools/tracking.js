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
      byKey.set(identity(record),record.tracked);
    }
    for (const w of list) {
      const key=identity(w);
      if (!byKey.has(key)) throw new Error('Missing word');
      w.tracked=byKey.get(key);
    }
  }
  async function resolve(api, input, valid, paint=()=>{}) {
    const changed = {error:'The card has changed. Open the picker again.'};
    if (!valid()) return changed;
    if (!input.word) {
      try { await readFlags(api,words); }
      catch { return {error:'Could not read tracking from Migaku. Reopen Track after Migaku has loaded.'}; }
      if (!valid()) return changed;
      if (input.summary) return {count:words.filter(w=>w.tracked).length};
      paint();
      return {words};
    }
    const match = words.find(w=>w.dictForm===input.word.dictForm && w.secondary===input.word.secondary &&
      w.partOfSpeech===input.word.partOfSpeech && !!w.individual===!!input.word.individual);
    if (!match) return changed;
    // Re-check the precise token after confirmation. A dictionary action in
    // the meantime may already have tracked it. Never toggle or double-save.
    await readFlags(api,[match]);
    if (!valid()) return changed;
    if (match.tracked) { paint(); return {ok:true}; }
    const saved = await api.WordListMgr_setTracked({...entry(match),language:'ja',tracked:true});
    if (saved===false || saved?.isSuccess===false) throw new Error('Save failed');

    // Follow Migaku's own dictionary action. Give offline devices a bounded
    // wait, and report a local save separately from a completed sync.
    let timer, syncPending=true;
    try {
      const result = await Promise.race([
        api.Syncer_pushSync(),
        new Promise(resolve=>{timer=setTimeout(()=>resolve(false),3000);})
      ]);
      syncPending = result===false || result?.isSuccess===false;
    } catch { /* A local read still tells us if Migaku saved the change. */ }
    finally { clearTimeout(timer); }
    await readFlags(api,[match]);
    if (!match.tracked) return {error:'Migaku still lists this word as untracked. Reopen Track after syncing.'};
    paint();
    return {ok:true,syncPending};
  }
  return {words,add,parse,individuals,resolve};
}

function wordRequest(action,data,signal) {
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
    },10000);
    channel.addEventListener('mpkt-words',event=>{
      try { finish(JSON.parse(event.detail)); }
      catch { finish({error:'Could not read the card.'}); }
    },{once:true});
    try {
      channel.textContent='(()=>{'+studyModule.toString()+';'+trackingWords.toString()+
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
    #choices button[data-tracked=true]{background:#163f46;color:#d4fff0;border-color:#469f91;opacity:1;cursor:default}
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
  const done = button(header,'Done',()=>dialog.close());
  dialog.oncancel = event => { if (done.disabled) event.preventDefault(); };
  const sentence=createElement('div');
  sentence.id='sentence'; sentence.hidden=true;
  dialog.append(header,sentence,status,choices,body);
  root.append(dialog);
  for (const kind of ['keydown','keyup','keypress','pointerdown','click','touchstart','touchend']) {
    root.addEventListener(kind,e=>e.stopPropagation());
  }
  dialog.addEventListener('close',()=>{
    done.disabled=false;
    body.replaceChildren(); choices.replaceChildren(); status.textContent='';
    sentence.hidden=true; sentence.textContent='';
  });
  function showTracking(options,valid,save,onCount=()=>{}) {
    const update=()=>onCount(options.filter(w=>w.tracked).length);
    update();
    if (!options.length) {
      status.textContent='No dictionary words found here.';
      return;
    }
    const trackedCount=options.filter(w=>w.tracked).length;
    status.textContent=trackedCount===options.length ? 'Everything shown is already tracked.' :
      (trackedCount ? trackedCount + ' already tracked. ' : '') + 'Choose a word or kanji to track.';
    let selection=0;
    function showTracked(btn) {
      btn.dataset.tracked='true';
      btn.setAttribute('aria-pressed','false');
      btn.disabled=true;
      btn.append(createElement('small','flag','✓ Tracked'));
    }
    let pending = false;
    async function select(word,btn) {
      if (!valid() || pending) return;
      const token = ++selection;
      const {dictForm,secondary} = word;
      for (const b of choices.querySelectorAll('button')) b.setAttribute('aria-pressed',String(b===btn));
      body.replaceChildren();
      const label = dictForm + (secondary && secondary!==dictForm ? ' · ' + secondary : '');
      if (word.tracked) return;
      status.textContent = 'Track ' + label + ' in Migaku?';
      const confirm = button(body,'Track ' + label,async b=>{
        if (!valid() || pending || token!==selection) return;
        pending=done.disabled=b.disabled=true;
        b.textContent='Saving ' + dictForm + '…';
        status.textContent='Checking Migaku’s word list…';
        const answer = await save(word);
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
    // Suggest only an unambiguous target. Selection never writes to Migaku.
    const targets=options.filter(w=>w.target && !w.individual);
    const suggested=targets.length===1 && !targets[0].tracked ? targets[0] : null;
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
