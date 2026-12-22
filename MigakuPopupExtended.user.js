// ==UserScript==
// @name         MigakuPopupExtended
// @namespace    http://tampermonkey.net/
// @version      0.4.0
// @homepageURL  https://github.com/final-cymbal/migaku-userscripts
// @updateURL    https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/MigakuPopupExtended.user.js
// @downloadURL  https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/MigakuPopupExtended.user.js
// @author       sguadalupe
// @description  Kanji and AI shortcuts above the dictionary, Academy stories and personal kanji and word notes.
// @license      GPL-3.0
// @icon         https://study.migaku.com/favicon.ico
// @match        http://*/*
// @match        https://*/*
// @connect      kanjiapi.dev
// @grant        GM_registerMenuCommand
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @run-at       document-start
// @noframes
// ==/UserScript==

// Modified 2026-12-22 from MigakuPopupExtended 0.1.0 by sguadalupe.
// Changes include an Academy reader, local index, source labels and request handling.
// Original and modified script distributed under GPL-3.0.
(function () {
  'use strict';

  var _GM_getValue = (() => typeof GM_getValue != "undefined" ? GM_getValue : void 0)();
  var _GM_setValue = (() => typeof GM_setValue != "undefined" ? GM_setValue : void 0)();
  var _GM_xmlhttpRequest = (() => typeof GM_xmlhttpRequest != "undefined" ? GM_xmlhttpRequest : void 0)();
  const CACHE_KEY = "migaku-popup-extended:kanji-cache:v1";
  const POPUP_SELECTOR = ".PopupDictContainer .UiPopupDict";
  const ENTRY_SELECTOR = ".UiDictEntry";
  const NAV_LIST_SELECTOR = ".UiDictMedia__nav__list";
  const PANEL_SELECTOR = '.UiDictMedia [role="tabpanel"]';
  const KANJI_REGEX = new RegExp("\\p{Unified_Ideograph}", "gu");
  const INJECTED_TAB_CLASS = "MPKT__tabButton";
  const INJECTED_PANEL_CLASS = "MPKT__panel";
  const HIDDEN_DISPLAY_ATTR = "data-mpkt-previous-display";
  const memoryCache = new Map();
  const pendingRequests = new Map();
  const popupStates = new WeakMap();
  const nativeTabListeners = new WeakSet();
  const styledRoots = new WeakSet();
  const observedRoots = new Map();
  let scanTimer;
  // Kanji Academy is read on the Study origin only. The userscript's storage
  // lets the same dictionary tab use those results on other sites.
  const IS_STUDY = location.origin === 'https://study.migaku.com';
  const ACADEMY_KEY = 'migaku-popup-extended:academy:v1';
  const DAY = 86400000;
  const SINGLE = /^\p{Unified_Ideograph}$/u;
  const menu = typeof GM_registerMenuCommand === 'function' ? GM_registerMenuCommand : null;
  let syncing = null, nextCheck = 0, lastVisible = '', generation = 0;
  let status = '', toast, toastTimeout;
  const readAcademy = () => {
    try {
      const cache = _GM_getValue(ACADEMY_KEY, {});
      if (cache && cache.entries && typeof cache.entries === 'object') return cache;
    } catch { /* The regular kanji tab is still available. */ }
    return { entries: {}, updated: 0 };
  };
  function writeAcademy(cache) {
    try { _GM_setValue(ACADEMY_KEY, cache); return true; }
    catch { return false; }
  }
  function notify(message) {
    if (!IS_STUDY || !document.body) return;
    if (!toast?.isConnected) {
      toast = createElement('div', 'MPKT__notice');
      toast.setAttribute('role', 'status');
      toast.style.cssText = 'position:fixed;bottom:32px;left:50%;transform:translateX(-50%);z-index:2147483645;max-width:min(420px,90vw);border-radius:16px;padding:12px 18px;font:500 14px/1.5 system-ui;background:#1f2046;color:white;border:1px solid #ffffff36;box-shadow:0 6px 24px #0003;pointer-events:none';
      document.body.append(toast);
    }
    toast.textContent = message;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast?.remove(), 6000);
  }
  // Academy fields contain formatted text. Only retain text, never markup,
  // media, account information, personal notes or the original card objects.
  function plain(value, limit = 400) {
    if (typeof value !== 'string') return '';
    const template = document.createElement('template');
    template.innerHTML = value.replace(/<br\s*\/?>|<\/p>/gi, '\n');
    template.content.querySelectorAll('script,style,svg,iframe,object').forEach(n => n.remove());
    return (template.content.textContent || '').replace(/[\u200b\ufeff]/g, '').replace(/[ \t]+/g, ' ')
      .replace(/\s*\n\s*/g, '\n').trim().slice(0, limit);
  }
  function academyInfo(data) {
    const character = plain(data.char, 10);
    const story = plain(data.story, 5000);
    if (!SINGLE.test(character) || !story || /^[-–—]$/.test(story)) return null;
    const components = [];
    for (const part of (data.parts || []).slice(0, 24)) {
      if (!Array.isArray(part)) continue;
      const [symbol, keyword, meaning] = part.map(x => plain(x, 100));
      const name = keyword || meaning;
      const label = [symbol, name !== symbol ? name : ''].filter(Boolean).join(' ');
      if (label) components.push(label);
    }
    const [kun, on] = String(data.readings || '').split(/\r?\n/);
    const readings = value => {
      const text = plain(value);
      return !text || /^[-–—]$/.test(text) ? [] : [text];
    };
    return {
      character, keyword: plain(data.keyword, 140), meaning: plain(data.meaning),
      story, components, kunReadings: readings(kun), onReadings: readings(on)
    };
  }

  // This small function runs in the page's module realm so the cached
  // Migaku module is reused. It has no GM privileges and makes no writes.
  // Never initialize another app or guess a course/card ID.
  async function readEnrolledCourse(channel) {
    const emit = payload => channel.dispatchEvent(new CustomEvent('mpkt-result', { detail: JSON.stringify(payload) }));
    const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
    const deadline = (promise, ms) => {
      let timer;
      const timeout = new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('timeout')), ms);
      });
      return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
    };
    const unlocked = flag => [false, 0, '0', 'false'].includes(flag);
    const isLocked = flag => [true, 1, '1', 'true'].includes(flag);
    const num = id => Number.isSafeInteger(Number(id)) && Number(id) > 0;
    try {
      if (location.origin !== 'https://study.migaku.com' || !document.getElementById('app')?.__vue_app__) {
        return emit({ error: 'Open Migaku Study after signing in.' });
      }
      const paths = [
        ...performance.getEntriesByType('resource').map(e => e.name),
        ...Array.from(document.querySelectorAll('link[rel="modulepreload"]'), link => link.href)
      ];
      const url = paths.reverse().find(x => /^https:\/\/study\.migaku\.com\/assets\/ApiWeb-[\w-]+\.js$/.test(x));
      if (!url) return emit({ error: 'Study module unavailable. Reload the Study home page.' });
      const {default: api} = await deadline(import(url), 8000);
      const overview = await deadline(api.DeckMgr_decksOverview({lang:'ja', includeLearningMaterials:true}), 10000);
      const decks = (overview?.decks || []).filter(d => d && num(d.id) && !isLocked(d.isLocked) &&
        (/kanji[\s:–—-]*(academy|course)|academy[\s:–—-]*kanji|漢字アカデミー/i.test(d.name || '') ||
         String(d.learningMaterialId) === '20808225382968'));
      if (!decks.length) return emit({error:'No enrolled Kanji Academy deck found. Open your Japanese course and refresh.'});
      const ids = new Set();
      for (const deck of decks) {
        const items = await deadline(api.DeckMgr_getCourseItemsSummary({id:deck.id}), 12000);
        for (const item of items || []) {
          const c = item?.card;
          if (!c || item.isLesson || isLocked(item.isLocked) || !unlocked(c.isLocked) || !num(c.id)) continue;
          if (c.typeId != null && Number(c.typeId) !== 5) continue;
          if (typeof c.title === 'string' && c.title.trim().startsWith('[')) continue;
          ids.add(c.id);
        }
      }
      if (!ids.size) return emit({error:'No unlocked Academy kanji found. Check the course in Migaku.'});
      const cards = [], noteIds = {};
      let failed = 0, consecutive = 0, done = 0;
      const discard = ['notes','extraInfo','audio','images','video','svg','charImage','fontImage','exampleSentences',
        'variants','variantOf','appearsIn','componentIn','radicals','sentence','definitions','targetWord','mnemonics'];
      for (const id of ids) {
        if (channel.dataset.cancel === 'yes') return;
        try {
          const card = await deadline(api.CardMgr_getCourseCard({id, x:true, discard}), 7000);
          consecutive = 0;
          if (!card || isLocked(card.isLocked) || (card.typeId != null && Number(card.typeId) !== 5)) continue;
          if (card.id != null && String(card.id) !== String(id)) continue;
          if (typeof card.char === 'string' && /^\p{Unified_Ideograph}$/u.test(card.char.trim())) noteIds[card.char.trim()] = id;
          if (!card.char || !card.story || typeof card.story !== 'string') continue;
          const parts = typeof card.components === 'string' ?
            card.components.split(/\r?\n/).map(line => line.split(';', 3)) : [];
          cards.push({char:card.char,keyword:card.keyword,meaning:card.meaning,
                      story:card.story,readings:card.kunyomiOnyomi,parts});
        } catch {
          failed++;
          if (++consecutive >= 3) break;
        } finally {
          if (++done % 25 === 0) {
            emit({progress:done, total:ids.size});
            await wait(60);
          }
        }
      }
      if (!cards.length && !Object.keys(noteIds).length) return emit({error:'No Academy stories returned. The regular kanji lookup is still active.'});
      emit({cards, noteIds, partial:failed > 0});
    } catch { emit({error:'Could not read the course. Let Migaku finish syncing and refresh the Academy index.'}); }
  }
  function readCourse(showProgress) {
    return new Promise(resolve => {
      const channel = document.createElement('script');
      let timer;
      const close = data => {
        clearTimeout(timer);
        channel.dataset.cancel = 'yes';
        channel.removeEventListener('mpkt-result', receive);
        channel.remove();
        resolve(data);
      };
      const receive = e => {
        try {
          const data = JSON.parse(e.detail);
          if (data.progress) {
            if (showProgress) notify('Reading Kanji Academy · ' + data.progress + ' / ' + data.total);
            return;
          }
          close(data);
        } catch { close({error:'The course data format was unexpected.'}); }
      };
      channel.addEventListener('mpkt-result', receive);
      timer = setTimeout(() => close({error:'Academy lookup timed out. Refresh from the Study home page.'}), 90000);
      try {
        channel.textContent = '(' + readEnrolledCourse.toString() + ')(document.currentScript);';
        document.head.appendChild(channel);
        channel.remove();
      } catch { close({error:'The browser blocked the course reader.'}); }
    });
  }

  function syncAcademy(manual = false) {
    if (!IS_STUDY) return;
    if (syncing) {
      if (manual) {
        notify('Kanji Academy is already loading…');
        syncing.then(() => notify(status));
      }
      return syncing;
    }
    if (!manual && Date.now() < nextCheck) return;
    const cache = readAcademy();
    if (!manual && cache.noteIds && cache.updated && Date.now() - cache.updated < DAY) {
      nextCheck = cache.updated + DAY;
      return;
    }
    nextCheck = Date.now() + 10 * 60000;
    if (manual) notify('Reading your unlocked Kanji Academy cards…');
    const stamp = generation;
    syncing = (async () => {
      const result = await readCourse(manual);
      if (stamp !== generation) return;
      if (result.error) { status = result.error; return; }
      const entries = result.partial ? readAcademy().entries : {};
      let count = 0;
      for (const card of result.cards) {
        const info = academyInfo(card);
        if (info) { entries[info.character] = info; count++; }
      }
      const noteIds = {...(result.partial ? readAcademy().noteIds : {}), ...result.noteIds};
      if (!count && !Object.keys(noteIds).length) { status = 'No usable Academy stories found. KanjiAPI is still available.'; return; }
      const updated = result.partial ? 0 : Date.now();
      if (!writeAcademy({updated,entries,noteIds})) { status = 'Could not save the Academy index.'; return; }
      status = 'Kanji Academy · ' + Object.keys(entries).length + ' stories saved' + (result.partial ? ' (partial, refresh to retry).' : '.');
      if (updated) nextCheck = updated + DAY;
    })().catch(() => { status = 'Could not update Kanji Academy. KanjiAPI is still available.'; })
    .finally(() => {
      syncing = null;
      if (stamp === generation && manual) notify(status);
    });
    return syncing;
  }

  // Retain a visible course story even if a future app update changes how
  // Study loads its course module. Only read standard Academy card fields.
  function captureVisibleStory() {
    const fields = document.querySelectorAll('.CourseStudyCard__fields');
    if (fields.length !== 1) { lastVisible = ''; return; }
    const field = fields[0];
    const char = Array.from(field.querySelectorAll('.CourseCardHugeCharacter'))
      .map(n => cleanText(n.textContent)).find(ch => SINGLE.test(ch));
    if (!char) return;
    const record = { char, parts:[] };
    for (const item of field.querySelectorAll('.CourseKanjiParagraph')) {
      const title = cleanText(item.firstElementChild?.textContent);
      const value = cleanText(item.querySelector('.CourseKanjiParagraph__body')?.textContent);
      if (/^(Story|ストーリー|Historia)$/i.test(title)) record.story = value;
      if (/^(Keyword|キーワード|Palabra clave)$/i.test(title)) record.keyword = value;
      if (/^(Meaning|意味|Significado)$/i.test(title)) record.meaning = value;
    }
    if (!record.story) return;
    for (const part of field.querySelectorAll('.CourseKanjiComponentBreakdown .UiCharacterComponentRow')) {
      record.parts.push(['character','keyword','meaning'].map(k => cleanText(part.querySelector('.UiCharacterComponentRow__'+k)?.textContent)));
    }
    const fingerprint = JSON.stringify(record);
    if (lastVisible === fingerprint) return;
    lastVisible = fingerprint;
    const cache = readAcademy();
    if (cache.entries[char]?.story) return;
    const info = academyInfo(record);
    if (info) { cache.entries[char] = info; writeAcademy(cache); }
  }
  function monitorStudy() {
    if (!IS_STUDY) return;
    if (menu) {
      menu('Refresh Kanji Academy', () => syncAcademy(true));
      menu('Kanji Academy status', () => {
        const n = Object.keys(readAcademy().entries).length;
        notify(syncing ? 'Reading Kanji Academy…' : n + ' saved stories. ' + (status || 'Refresh from the Tampermonkey menu if needed.'));
      });
      menu('Clear Kanji Academy cache', () => {
        generation++;
        nextCheck = Date.now() + DAY;
        status = 'Cleared. Use Refresh Kanji Academy to load again.';
        if (writeAcademy({entries:{},updated:0})) notify(status);
      });
    }
    const tick = () => {
      if (document.hidden) return;
      const main = document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected="ja"]');
      if (!main) return;
      captureVisibleStory();
      if (Date.now() >= nextCheck && !syncing) syncAcademy();
    };
    setTimeout(tick, 2500);
    setInterval(tick, 4000);
  }

  // Only for direct Japanese /collection/word-cards links opened alongside
  // a running Migaku tab. No second Migaku app or database writer is started.
  const VIEW_KEY = 'mpkt:word-viewer:v1';
  const VIEW_PATH = /^\/collection\/word-cards\/?$/;
  function lookupParams(url) {
    if (url.origin !== 'https://study.migaku.com' || !VIEW_PATH.test(url.pathname)) return null;
    const dictForm = url.searchParams.get('dictForm') || '';
    const secondary = url.searchParams.get('secondary') || '';
    const language = url.searchParams.get('language') || 'ja';
    if (language !== 'ja' || !dictForm.trim() || dictForm.length > 128 || secondary.length > 128) return null;
    return {dictForm,secondary,language};
  }
  function owner() {
    try {
      const current = JSON.parse(localStorage.getItem(VIEW_KEY) || 'null');
      if (current?.id && Math.abs(Date.now() - current.time) < 95000) return current.id;
    } catch { /* Storage blocked or no active Study tab. */ }
    return '';
  }

  // This code runs only in the existing Study page. The viewer can request
  // this one read operation. It cannot select arbitrary methods or URLs.
  async function findWord(channel) {
    const reply = result => channel.dispatchEvent(new CustomEvent('mpkt-result', {detail:JSON.stringify(result)}));
    try {
      const {dictForm, secondary, ids} = JSON.parse(channel.dataset.lookup);
      const paths = [...performance.getEntriesByType('resource').map(e => e.name),
                     ...Array.from(document.querySelectorAll('link[rel="modulepreload"]'), el => el.href)];
      const url = paths.reverse().find(x => /^https:\/\/study\.migaku\.com\/assets\/ApiWeb-[\w-]+\.js$/.test(x));
      const app = document.getElementById('app')?.__vue_app__;
      if (!url || !app || !document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected="ja"]')) throw new Error();
      const {default: api} = await import(url);
      const user = app.config?.globalProperties?.$pinia?._s?.get('user');
      const available = c => c && !c.isLocked && !c.del && !c.seedDel;
      const clean = v => {
        if (typeof v !== 'string') return '';
        const t = document.createElement('template');
        t.innerHTML = v.replace(/<br\s*\/?>|<\/(?:p|div|li)>/gi,'\n');
        t.content.querySelectorAll('script,style,svg,iframe,object,rt').forEach(n => n.remove());
        return t.content.textContent.replace(/[\u200b\ufeff]/g,'').replace(/\u00a0/g,' ')
          .replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim().slice(0,8000);
      };
      function personal(value) {
        // Academy stores the editable story and the personal note separately.
        if (typeof value === 'string' && value.trim().startsWith('{')) {
          try { value = JSON.parse(value); } catch { return ''; }
        }
        return clean(typeof value === 'object' ? value?.note : value);
      }
      const discard = ['audio','images','video','svg','charImage','fontImage','exampleSentences',
        'variants','appearsIn','componentIn','definitions','components','mnemonics','story'];
      const templates = new Map(), kanjiNotes = {}, academy = [], rows = [], jobs = [];
      const isNotes = field => [field?.name,field?.component,field?.type,field?.key,field]
        .some(v => typeof v === 'string' && /^(?:notes?|notiz(?:en)?|メモ|ノート|備考|notas?)$/i.test(v.trim()));
      async function wordNote(id, course) {
        const card = course ? await api.CardMgr_getCourseCard({id,x:true,discard}) : await api.CardMgr_get({id});
        if (!available(card) || (card.id != null && String(card.id) !== String(id))) return '';
        const direct = personal(card.notes ?? card.note);
        if (direct || course || !card.fields) return direct;
        const fields = card.fields;
        if (!Array.isArray(fields)) {
          const key = Object.keys(fields).find(isNotes);
          return key ? clean(fields[key]?.value ?? fields[key]) : '';
        }
        let template = card.cardType;
        if (!template && card.typeId != null && api.CardTypeMgr_get) {
          if (!templates.has(card.typeId)) templates.set(card.typeId,api.CardTypeMgr_get({id:card.typeId}));
          template = await templates.get(card.typeId);
        }
        const notes = [];
        for (const [i,f] of fields.entries()) {
          if (isNotes(template?.fields?.[i]) || (typeof f === 'object' && isNotes(f))) {
            const note = clean(f?.value ?? f);
            if (note) notes.push(note);
          }
        }
        return notes.join('\n');
      }
      for (const [ch,id] of ids) {
        if (!Number.isSafeInteger(id) || id < 1 || !dictForm.includes(ch)) continue;
        jobs.push(async () => {
          const c = await api.CardMgr_getCourseCard({id,x:true,discard});
          if (!available(c) || (c.id != null && String(c.id) !== String(id)) ||
              (c.typeId != null && Number(c.typeId) !== 5) || c.char?.trim() !== ch) return;
          academy.push(ch);
          const note = personal(c.notes ?? c.note);
          if (note) kanjiNotes[ch] = note;
        });
      }
      let hits = [];
      try {
        hits = await api.CardMgr_searchByWord({dictForm,secondary,language:'ja',query:'',offset:0,limit:50});
      } catch { /* Still show the Academy notes. */ }
      if (!Array.isArray(hits)) hits = [];
      if (!secondary && !hits.length && api.CardMgr_search) {
        // Some popups expose no reading. Never attach a partial sentence match.
        const norm = s => clean(s).normalize('NFKC').replace(/\[[^\]]+\]/g,'').trim();
        try {
          const found = await api.CardMgr_search({query:dictForm,queryField:'',kind:'ALL',
            deckIds:[],typeIds:[],lang:'ja',offset:0,limit:50});
          hits = found.filter(h => norm(h.card?.targetWord || h.card?.primary) === norm(dictForm));
        } catch { /* An empty result is valid. */ }
      }
      const seen = new Set();
      for (const hit of hits.slice(0,50)) {
        const c = hit?.card;
        if (!available(c) || hit.isLocked) continue;
        const course = hit.type === 'CourseCard';
        const allowed = c.isSample || (!user?.isFreeTrial &&
          (c.isLocked === false || c.isLocked === 0 || (user?.isFreeTrial === false && user.subscriptionTierInitialized !== false)));
        if (hit.type !== 'CustomCard' && !(course && allowed)) continue;
        const id = Number(c.cardId ?? c.id);
        const valid = Number.isSafeInteger(id) && id !== 0;
        if (valid && seen.has(id)) continue;
        if (valid) seen.add(id);
        const text = v => typeof v === 'string' ? v.slice(0,1000) : '';
        const row = {title:text(c.targetWord || c.primary), subtitle:text(c.secondary),
          interval:Number(c.interval)||0, course, id:valid ? id : null};
        rows.push(row);
        if (valid && !ids.some(pair => pair[1] === id)) jobs.push(async () => {
          const note = await wordNote(id,course);
          if (note) row.note = note;
        });
      }
      async function reader() {
        while (jobs.length && !channel.dataset.stop) {
          try { await jobs.shift()(); } catch { /* A missing note must not hide another card. */ }
        }
      }
      await Promise.all([reader(),reader(),reader()]);
      if (!channel.dataset.stop) reply({rows,kanjiNotes,academy,more:hits.length >= 50,hidden:rows.length < hits.length});
    } catch { reply({error:true}); }
  }
  async function localLookup({dictForm,secondary}) {
    if (!IS_STUDY || !dictForm || dictForm.length > 128 || secondary.length > 128) return {};
    if (syncing) await Promise.race([syncing,new Promise(r => setTimeout(r,1500))]);
    const map = readAcademy().noteIds || {};
    const ids = extractUniqueKanji(dictForm).filter(ch => map[ch]).map(ch => [ch,Number(map[ch])]);
    return new Promise(resolve => {
      const channel = document.createElement('script');
      const timer = setTimeout(() => { channel.dataset.stop = 'yes'; resolve({}); },6000);
      channel.dataset.lookup = JSON.stringify({dictForm,secondary,ids});
      channel.addEventListener('mpkt-result', e => {
        clearTimeout(timer);
        try { resolve(JSON.parse(e.detail)); } catch { resolve({}); }
      }, {once:true});
      try {
        channel.textContent = '(' + findWord.toString() + ')(document.currentScript);';
        document.head.append(channel);
      } catch { clearTimeout(timer); resolve({}); }
      finally { channel.remove(); }
    });
  }
  // Only the main, signed-in Study tab runs this editor. No other tab can
  // supply the note text, choose the card ID or save on the user's behalf.
  async function academyEditor(channel) {
    if (location.origin !== 'https://study.migaku.com' || document.getElementById('mpkt-editor')) return;
    const {id,ch} = JSON.parse(channel.dataset.target);
    if (!Number.isSafeInteger(id) || id <= 0 || !/^\p{Unified_Ideograph}$/u.test(ch)) return;
    const host = document.createElement('div');
    host.id = 'mpkt-editor';
    const root = host.attachShadow({mode:'open'});
    root.innerHTML = `
      <style>
        dialog{color-scheme:dark;box-sizing:border-box;width:min(420px,94vw);max-height:88dvh;overflow:auto;
          border:1px solid #49466d;border-radius:20px;background:#1f2045;color:#f6f5ff;padding:21px;
          font:14px/1.5 system-ui,sans-serif;box-shadow:0 12px 60px #0005;margin:auto}
        dialog::backdrop{background:#07021ba6}
        header{display:flex;align-items:center;gap:14px;margin-bottom:12px}
        b{font:36px/1.25 system-ui,sans-serif} strong{font-size:17px}
        textarea{resize:vertical;min-height:110px;width:100%;box-sizing:border-box;border:1px solid #6b6794;
          background:#11112e;color:inherit;font:16px/1.5 system-ui,sans-serif;padding:12px;border-radius:11px}
        p{font-size:13px;color:#cecee7;margin:8px 0 16px}
        footer{display:flex;justify-content:flex-end;gap:8px}
        button{font:600 14px system-ui;border:none;border-radius:10px;padding:11px 16px;cursor:pointer;
          color:white;background:#3b3b64}
        #save{background:#64e1c4;color:#101538}button:disabled{opacity:.48;cursor:default}
      </style>
      <dialog aria-label="Academy note">
        <header><b></b><strong>My Academy note</strong></header>
        <textarea disabled rows="5" aria-label="Note" placeholder="Write your mnemonic or a reminder"></textarea>
        <p role="status">Opening your Academy card…</p>
        <footer><button id="cancel">Cancel</button><button id="save" disabled>Save note</button></footer>
      </dialog>`;
    document.body.append(host);
    const el = s => root.querySelector(s);
    const dialog = el('dialog'), field = el('textarea'), status = el('p'), save = el('#save'), cancel = el('#cancel');
    el('b').textContent = ch;
    let saving = false;
    dialog.onclose = () => host.remove();
    dialog.oncancel = e => { if (saving) e.preventDefault(); };
    cancel.onclick = () => { if (!saving) dialog.close(); };
    for (const key of ['keydown','keyup','keypress','pointerdown','click','touchstart','touchend']) {
      dialog.addEventListener(key, e => e.stopPropagation());
    }
    dialog.showModal();
    try {
      const paths = [...performance.getEntriesByType('resource').map(e => e.name),
                     ...Array.from(document.querySelectorAll('link[rel="modulepreload"]'), el => el.href)];
      const url = paths.reverse().find(x => /^https:\/\/study\.migaku\.com\/assets\/ApiWeb-[\w-]+\.js$/.test(x));
      const app = document.getElementById('app')?.__vue_app__;
      const japanese = () => document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected="ja"]');
      if (!url || !app || !japanese()) throw new Error();
      const {default: api} = await import(url);
      if (typeof api.CardMgr_updateNote !== 'function') throw new Error();
      const read = async () => {
        if (!japanese() || document.getElementById('app')?.__vue_app__ !== app) throw new Error();
        const c = await api.CardMgr_getCourseCard({id,x:true});
        if (!c || String(c.id) !== String(id) || c.char?.trim() !== ch ||
            Number(c.typeId) !== 5 || c.isLocked || c.del || c.seedDel) throw new Error();
        const notes = c.notes ? JSON.parse(c.notes) : {};
        if (!notes || typeof notes !== 'object' || Array.isArray(notes) ||
            (notes.note != null && typeof notes.note !== 'string')) throw new Error();
        return notes;
      };
      const baseline = (await read()).note ?? '';
      if (!dialog.open) return;
      const t = document.createElement('template');
      t.innerHTML = baseline.replace(/<br\s*\/?>|<\/(?:p|div|li)>/gi,'\n');
      t.content.querySelectorAll('script,style,svg,iframe,object').forEach(n => n.remove());
      const original = t.content.textContent.replace(/\u00a0/g,' ').trim();
      field.value = original;
      field.disabled = false;
      field.focus();
      status.textContent = 'Saves as plain text in Notes. Your Academy story stays unchanged.';
      field.oninput = () => {
        save.disabled = saving || !field.value.trim() || field.value.trim() === original;
      };
      save.onclick = async event => {
        const value = field.value.trim();
        if (!event.isTrusted || !value || value === original || saving || !dialog.open) return;
        saving = field.disabled = save.disabled = cancel.disabled = true;
        status.textContent = 'Saving…';
        try {
          const latest = await read();
          if ((latest.note ?? '') !== baseline) {
            status.textContent = 'Your note changed elsewhere. Copy your draft and reopen before saving.';
            field.readOnly = true;
            return;
          }
          if (!dialog.open || !host.isConnected || !japanese()) return;
          const escaped = value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>');
          const note = JSON.stringify({...latest,note:escaped});
          await api.CardMgr_updateNote({id,note});
          if ((await read()).note !== escaped) throw new Error();
          channel.dispatchEvent(new CustomEvent('mpkt-saved',{detail:value}));
          dialog.close();
        } catch {
          status.textContent = 'Save could not be verified. Copy your draft and check the card in Study.';
          field.readOnly = true;
        } finally {
          saving = field.disabled = cancel.disabled = false;
          if (field.readOnly) { save.disabled = true; field.oninput = null; }
        }
      };
    } catch { status.textContent = 'This card cannot be edited here. Open it in Kanji Academy.'; }
  }
  function openEditor(ch, onSaved) {
    if (!IS_STUDY || !SINGLE.test(ch) || !document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected="ja"]')) return;
    const id = Number(readAcademy().noteIds?.[ch]);
    if (!Number.isSafeInteger(id) || id <= 0) return notify('Refresh Kanji Academy and try again.');
    const channel = document.createElement('script');
    channel.dataset.target = JSON.stringify({id,ch});
    channel.addEventListener('mpkt-saved', e => {
      onSaved?.(e.detail);
      notify('Academy note saved · ' + ch);
    },{once:true});
    try {
      channel.textContent = '(' + academyEditor.toString() + ')(document.currentScript);';
      document.head.append(channel);
    } finally { channel.remove(); }
  }
  function registerWordOwner() {
    if (!IS_STUDY || typeof BroadcastChannel !== 'function') return;
    const id = crypto.randomUUID();
    let bus;
    const beat = () => {
      if (!document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected="ja"]')) { release(); return; }
      try {
        if (!bus) {
          bus = new BroadcastChannel(VIEW_KEY);
          bus.onmessage = event => {
            const msg = event.data;
            if (msg?.owner !== id || !/^[\da-f-]{36}$/.test(msg.token)) return;
            if (msg.kind === 'open-editor' && typeof msg.ch === 'string' && SINGLE.test(msg.ch)) {
              openEditor(msg.ch);
              return;
            }
            if (msg.kind !== 'lookup') return;
            let params;
            try { params = lookupParams(new URL(msg.url)); } catch { return; }
            if (!params) return;
            const target = bus;
            localLookup(params).then(result => {
              if (target === bus) target.postMessage({kind:'reply',token:msg.token,result});
            });
          };
        }
        localStorage.setItem(VIEW_KEY, JSON.stringify({id,time:Date.now()}));
      } catch { release(); }
    };
    function release() {
      bus?.close(); bus = null;
      try { if (owner() === id) localStorage.removeItem(VIEW_KEY); } catch { /* ignore */ }
    }
    beat();
    const timer = setInterval(beat, 20000);
    const first = setTimeout(beat, 1500), second = setTimeout(beat, 5000);
    const visible = () => { if (!document.hidden && document.querySelector('.MIGAKU-SRS')) beat(); };
    document.addEventListener('visibilitychange', visible);
    window.addEventListener('pagehide', () => {
      clearInterval(timer);
      clearTimeout(first);
      clearTimeout(second);
      document.removeEventListener('visibilitychange', visible);
      release();
      window.addEventListener('pageshow', event => { if (event.persisted) registerWordOwner(); }, {once:true});
    }, {once:true});
  }
  function maybeWordViewer() {
    if (!IS_STUDY || typeof BroadcastChannel !== 'function' || document.readyState !== 'loading') return false;
    const query = lookupParams(new URL(location.href));
    if (!query || !owner() || document.querySelector('#app[data-v-app]')) return false;
    // The second tab is a read-only document. Leave every other Migaku
    // route and the app's single-session check untouched.
    document.open();
    document.write('<!doctype html><html><head><meta charset="utf-8"></head><body></body></html>');
    document.close();
    const html = document.documentElement || document.appendChild(document.createElement('html'));
    const head = document.createElement('head'), body = document.createElement('body');
    html.replaceChildren(head,body);
    html.lang = 'en';
    const meta = document.createElement('meta');
    meta.name = 'viewport'; meta.content = 'width=device-width, initial-scale=1';
    head.append(meta, createElement('title','',query.dictForm+' · My cards'));
    head.append(createElement('style','',`
      :root{color-scheme:dark; font:15px/1.5 system-ui,sans-serif; background:#0c0926; color:#f6f5ff}
      *{box-sizing:border-box} body{margin:0} main{max-width:680px;margin:6vh auto;padding:24px}
      header{display:flex;justify-content:space-between;align-items:center;color:#aaa9c8;font-size:13px}
      small{color:#61dbbe} h1{font-size:clamp(34px,6vw,56px);margin:18px 0 0;line-height:1.3}
      h2{font-size:16px;margin:26px 0 12px} p{margin:4px 0;color:#bfbed9}
      section.preview, .MPKT__row{background:#1d1b40;padding:16px;border-radius:16px;margin:10px 0;overflow-wrap:anywhere}
      b{font-size:20px} button{font:inherit;color:white;border:1px solid #ffffff24;background:#33305e;padding:7px 15px;border-radius:24px;cursor:pointer}
      button:hover{background:#49447e} a{color:inherit} .actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:24px}
      .MPKT__panel{padding:0!important;height:auto!important}.MPKT__statusLabel{display:flex;gap:5px;border-radius:8px;background:#302d60;font-size:12px;padding:4px 8px}
    `));
    const main = createElement('main');
    const bar = createElement('header');
    bar.append(createElement('span','','Migaku · My cards'),createElement('small','','Read-only lookup'));
    const list = createElement('div'), label = createElement('h2','','Looking up cards…');
    const tools = createElement('div','actions'), again = createElement('button','','Refresh');
    const chars = extractUniqueKanji(query.dictForm);
    const panel = createElement('div',INJECTED_PANEL_CLASS);
    let currentNotes;
    panel.hidden = true;
    if (chars.length) {
      const kanji = createElement('button','','漢  Kanji');
      kanji.onclick = async () => {
        if (!panel.hidden) { panel.hidden = true; return; }
        renderLoading(panel,query.dictForm);
        renderRows(panel,await fetchKanjiRows(chars));
        applyNotes(panel,currentNotes,false);
      };
      tools.append(kanji);
      if (location.hash === '#notes') kanji.click();
    }
    tools.append(again);
    main.append(bar,createElement('h1','',query.dictForm),createElement('p','',query.secondary),tools,panel,label,list);
    body.append(main);
    injectStyles(document);
    let activeBus, timeout;
    function ask() {
      activeBus?.close(); clearTimeout(timeout);
      currentNotes = null;
      applyNotes(panel,null,false);
      list.replaceChildren(); label.textContent = 'Looking up cards…';
      const bus = activeBus = new BroadcastChannel(VIEW_KEY);
      const token = crypto.randomUUID();
      const finish = result => {
        clearTimeout(timeout);
        bus.close();
        if (!result || !Array.isArray(result.rows)) {
          label.textContent = 'The Study tab did not respond.';
          list.append(createElement('p','','Switch to your existing Migaku tab, let it load, then return and press Refresh. If it is closed, reload this tab once the session has ended.'));
          return;
        }
        currentNotes = result;
        applyNotes(panel,result,false);
        label.textContent = result.rows.length ? 'Matching cards' : 'No preview available';
        for (const row of result.rows) {
          const card = createElement('section','preview');
          card.append(createElement('b','',plain(row.title) || query.dictForm),
            createElement('p','',plain(row.subtitle,1000)),
            createElement('small','',(row.course?'Course':'Personal') + ' · ' + (row.interval>0 ? Math.round(row.interval)+' day interval' : 'New')));
          if (row.note) card.append(noteBlock('My word note',row.note));
          list.append(card);
        }
        if (result.more || result.hidden) list.append(createElement('p','','Preview shows up to 50 results and omits unavailable cards and lessons.'));
        else if (!result.rows.length) list.append(createElement('p','','No saved cards matched this word and reading.'));
      };
      timeout = setTimeout(() => finish(null), 9000);
      bus.onmessage = e => { if (e.data?.kind === 'reply' && e.data.token === token) finish(e.data.result); };
      bus.postMessage({kind:'lookup',owner:owner(),token,url:location.href});
    }
    again.onclick = ask;
    ask();
    return true;
  }

  let cacheLoaded = false;
  function loadPersistentCache() {
    if (cacheLoaded) return;
    cacheLoaded = true;
    try {
      const saved = _GM_getValue(CACHE_KEY, {});
      for (const [kanji, info] of Object.entries(saved)) {
        if (info && info.character === kanji) memoryCache.set(kanji, info);
      }
    } catch (error) {
    }
  }
  function savePersistentCache() {
    try {
      _GM_setValue(CACHE_KEY, Object.fromEntries(memoryCache.entries()));
    } catch (error) {
    }
  }
  function normalizeApiResponse(character, data) {
    return {
      character,
      meanings: (data.meanings ?? []).filter(Boolean),
      kunReadings: (data.kun_readings ?? []).filter(Boolean),
      onReadings: (data.on_readings ?? []).filter(Boolean),
      strokeCount: data.stroke_count ?? null,
      grade: data.grade ?? null,
      jlpt: data.jlpt ?? null,
      heisigKeyword: data.heisig_en ?? null
    };
  }
  function requestKanji(character) {
    loadPersistentCache();
    if (memoryCache.has(character)) {
      return Promise.resolve(memoryCache.get(character) ?? null);
    }
    const pending = pendingRequests.get(character);
    if (pending) {
      return pending;
    }
    const request = new Promise((resolve) => {
      _GM_xmlhttpRequest({
        method: "GET",
        url: `https://kanjiapi.dev/v1/kanji/${encodeURIComponent(character)}`,
        headers: { Accept: "application/json" },
        anonymous: true,
        timeout: 8000,
        ontimeout: () => resolve(null),
        onabort: () => resolve(null),
        onload: (response) => {
          try {
            if (response.status < 200 || response.status >= 300 || !response.responseText) {
              resolve(null);
              return;
            }
            const parsed = JSON.parse(response.responseText);
            if (parsed.kanji !== character) { resolve(null); return; }
            const info = normalizeApiResponse(character, parsed);
            memoryCache.set(character, info);
            savePersistentCache();
            resolve(info);
          } catch (error) {
            resolve(null);
          }
        },
        onerror: (error) => {
          resolve(null);
        }
      });
    });
    pendingRequests.set(character, request);
    request.then(() => pendingRequests.delete(character), () => pendingRequests.delete(character));
    return request;
  }
  async function fetchKanjiRows(characters) {
    // A cached public result never takes precedence over an Academy story.
    if (syncing) await Promise.race([syncing, new Promise(r => setTimeout(r, 1600))]);
    const entries = readAcademy().entries;
    const rows = await Promise.all(characters.map(async character => {
      const match = entries[character];
      if (match?.character === character && match.story) return { ...match, academy:true };
      try {
        const info = await requestKanji(character);
        if (info) return info;
      } catch { /* Keep the remaining characters usable. */ }
      return {character, unavailable:true};
    }));
    return rows;
  }
  function cleanText(value) {
    return (value ?? "").replace(/\u200b/g, "").trim();
  }
  function getTargetWord(entry) {
    const term = entry.querySelector(".UiDictEntry__header [data-mgk-term]")?.getAttribute("data-mgk-term");
    if (cleanText(term)) return cleanText(term);
    const surfaceText = Array.from(entry.querySelectorAll(".UiDictEntry__header__title .migaku-surface")).map((node) => cleanText(node.textContent)).join("");
    if (cleanText(surfaceText)) return cleanText(surfaceText);
    const footerWord = entry.querySelector(".UiPopupDict__footer__singleWord")?.textContent;
    if (cleanText(footerWord)) return cleanText(footerWord);
    const headerTitle = entry.querySelector(".UiDictEntry__header__title")?.textContent;
    return cleanText(headerTitle);
  }
  function extractUniqueKanji(text) {
    const seen = new Set();
    const result = [];
    for (const match of text.matchAll(KANJI_REGEX)) {
      const character = match[0];
      if (seen.has(character)) continue;
      seen.add(character);
      result.push(character);
    }
    return result;
  }
  function createElement(tagName, className, textContent) {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    if (textContent !== void 0) element.textContent = textContent;
    return element;
  }
  // Observe newly added subtrees. A periodic check covers shadow roots attached
  // to elements that were already present when their parent was observed.
  function discoverRoots(node, deep = false) {
    const visit = element => {
      const root = element.shadowRoot;
      if (!root || (!deep && observedRoots.has(root))) return;
      observeRoot(root);
      discoverRoots(root, deep);
    };
    if (node instanceof Element) visit(node);
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_ELEMENT);
    while (walker.nextNode()) visit(walker.currentNode);
  }
  function pruneRoots() {
    for (const [root, observer] of observedRoots) {
      if (root === document || root.host.isConnected) continue;
      observer.disconnect();
      observedRoots.delete(root);
    }
  }
  function discoverAll() {
    if (document.hidden) return;
    pruneRoots();
    discoverRoots(document, true);
    scheduleScan();
  }
  function queryAllAcrossRoots(selector, roots) {
    const seen = new Set();
    const result = [];
    for (const root of roots) {
      for (const element of Array.from(root.querySelectorAll(selector))) {
        if (seen.has(element)) continue;
        seen.add(element);
        result.push(element);
      }
    }
    return result;
  }
  function observeRoot(root) {
    if (observedRoots.has(root)) return;
    const observer = new MutationObserver(records => {
      let changed = false, removed = false;
      for (const record of records) {
        if (record.removedNodes.length) removed = true;
        if (record.target instanceof Element && record.target.closest(".PopupDictContainer")) changed = true;
        for (const node of record.addedNodes) {
          if (!(node instanceof Element) || !node.isConnected) continue;
          discoverRoots(node);
          if (!changed && (node.matches(".PopupDictContainer") || node.querySelector(".PopupDictContainer"))) changed = true;
        }
      }
      if (removed && observedRoots.size > 1) pruneRoots();
      if (changed) scheduleScan();
    });
    observedRoots.set(root, observer);
    observer.observe(root, {childList:true, subtree:true, attributes:true, attributeFilter:["data-mgk-term","data-mgk-secondary","aria-label","aria-selected","aria-disabled"]});
    scheduleScan();
  }
  function injectStyles(root) {
    if (styledRoots.has(root)) return;
    styledRoots.add(root);
    const style = document.createElement("style");
    style.textContent = `
    .MPKT__navItem { list-style:none; flex-shrink:0; }
    .MPKT__shortcuts {
      display:grid; grid-template-columns:minmax(0, .8fr) minmax(0, 1.8fr);
      gap:7px; padding:9px 12px; box-sizing:border-box; width:100%;
      flex:none; border-bottom:1px solid rgba(133,124,186,.19);
    }
    .MPKT__shortcuts button {
      display:flex; align-items:center; justify-content:center;
      padding:7px 5px; margin:0; min-height:36px; box-sizing:border-box; border-radius:11px;
      border:1px solid rgba(142,129,231,.45); background:rgba(143,124,234,.13);
      font:600 13px/1.3 system-ui,sans-serif; text-align:center; text-transform:none;
      color:var(--foreground,inherit); white-space:normal; cursor:pointer; touch-action:manipulation;
    }
    .MPKT__shortcuts .MPKT__quickAI { background:rgba(33,186,159,.10); border-color:rgba(33,186,159,.36); }
    .MPKT__shortcuts button:disabled { opacity:.48; cursor:default; }
    .MPKT__shortcuts button[aria-pressed="true"],.MPKT__shortcuts button:hover:enabled {
      background:#6151be; border-color:#7666d2; color:white;
    }
    .MPKT__shortcuts button:focus-visible { outline:2px solid #9687ec; outline-offset:1px; }
    .MPKT__edit {
      background:rgba(130,133,230,.12); border:1px solid #8889d982; border-radius:9px;
      color:inherit; font:600 12px/1.4 system-ui,sans-serif; padding:7px 10px; cursor:pointer;
      white-space:normal; margin:4px 0;
    }
    .MPKT__edit:hover { background:rgba(130,133,230,.23); }

    .${INJECTED_TAB_CLASS}[aria-selected="true"] {
      background: var(--accent-1, rgba(124, 58, 237, 0.14));
      color: var(--foreground-accent-1, currentColor);
    }

    .MPKT__icon {
      align-items: center;
      display: inline-flex;
      font-family: var(--font-japanese, "Yu Gothic", "Meiryo", sans-serif);
      font-size: 17px;
      font-weight: 700;
      height: 24px;
      justify-content: center;
      line-height: 1;
      width: 24px;
    }

    .${INJECTED_PANEL_CLASS} {
      box-sizing: border-box;
      color: var(--foreground, currentColor);
      font-family: inherit;
      height: 100%;
      max-height: 100%;
      overflow: auto;
      padding: 12px 14px 14px;
    }

    .MPKT__note {
      margin: 8px 0;
      padding: 9px 12px;
      border-left: 3px solid #8791ee;
      background: rgba(130, 133, 230, .13);
      border-radius: 0 9px 9px 0;
      color: inherit;
      font: 14px/1.5 system-ui, sans-serif;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      user-select: text;
      -webkit-user-select: text;
    }
    .MPKT__note strong { display:block; font-size:12px; margin-bottom:3px; }
    .MPKT__notesLink { color:inherit; display:inline-block; padding:6px; font-size:13px; }
    .MPKT__list {
      display: grid;
      gap: 8px;
    }

    .MPKT__row {
      display: grid;
      gap: 10px;
      grid-template-columns: 48px minmax(0, 1fr);
    }

    .MPKT__character {
      align-self: start;
      color: inherit;
      font-family: var(--font-japanese, "Yu Gothic", "Meiryo", sans-serif);
      font-size: 32px;
      font-weight: 700;
      line-height: 1;
      margin: 0;
      margin-top: 8px;
      text-align: center;
      text-decoration: none;
    }

    .MPKT__character:hover {
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    .MPKT__content {
      min-width: 0;
    }

    .MPKT__meanings {
      font-size: 13px;
      font-weight: 700;
      line-height: 1.35;
      margin: 0 0 6px;
    }

    .MPKT__readings {
      display: grid;
      gap: 3px;
      margin: 8px 0;
    }

    .MPKT__readingLabel {
      font-weight: 700;
      opacity: 0.8;
    }

    .MPKT__chips {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
    }

    .MPKT__statusLabel { max-width: 100%; }
    .MPKT__row + .MPKT__row { border-top: 1px solid color-mix(in srgb, currentColor 14%, transparent); padding-top: 12px; }
    .MPKT__source {
      display: inline-flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 650;
      line-height: 1.6; margin-bottom: 4px; opacity: .8;
    }
    .MPKT__source::before { content:''; width: 6px; height: 6px; border-radius: 100%; background: #9396b1; }
    .MPKT__source.-academy { opacity: 1; }
    .MPKT__source.-academy::before { background: #00c7a4; }
    .MPKT__story {
      background: rgba(0,199,164,.085); border-inline-start: 2px solid #00c7a4;
      border-radius: 2px 9px 9px 2px; padding: 8px 10px; white-space: pre-line;
      font-size: 13px; font-weight: 450; line-height: 1.5; overflow-wrap: anywhere; margin: 7px 0;
    }
    .MPKT__parts { display:flex; flex-wrap:wrap; gap:4px; margin:6px 0; }
    .MPKT__part { font: inherit; font-size:12px; background:rgba(132,136,182,.16);
      padding:3px 7px; border-radius:7px; line-height:1.45; overflow-wrap:anywhere; }
    .MPKT__hint { opacity:.78; font-size:11px; line-height:1.5; margin:10px 0 0; }
    .MPKT__hint a { color:inherit; text-decoration:underline; }
    .MPKT__meaning { font-size:13px; line-height:1.45; margin:0 0 5px; }
    .MPKT__readings p { margin:0; font-size:12px; line-height:1.5; }
  `;
    if (root instanceof Document) {
      root.documentElement.appendChild(style);
    } else {
      root.appendChild(style);
    }
  }
  function ensurePopupState(popup) {
    const existing = popupStates.get(popup);
    if (existing) return existing;
    const stableId = popup.getAttribute("data-popup-id") ?? popup.id.trim();
    const randomId = typeof crypto.randomUUID === "function" ? crypto.randomUUID() : String(Date.now());
    const popupId = stableId || randomId;
    const state = { id: popupId, active: false, renderToken: 0 };
    popupStates.set(popup, state);
    return state;
  }
  function getPanel(entry) {
    const panel = entry.querySelector(PANEL_SELECTOR);
    return panel instanceof HTMLElement ? panel : null;
  }
  function hideNativePanelChildren(panel) {
    for (const child of Array.from(panel.children)) {
      if (child.classList.contains(INJECTED_PANEL_CLASS)) continue;
      const element = child;
      if (!element.hasAttribute(HIDDEN_DISPLAY_ATTR)) {
        element.setAttribute(HIDDEN_DISPLAY_ATTR, element.style.display);
      }
      element.style.display = "none";
    }
  }
  function restoreNativePanelChildren(panel) {
    for (const child of Array.from(panel.children)) {
      if (child.classList.contains(INJECTED_PANEL_CLASS)) continue;
      const element = child;
      if (!element.hasAttribute(HIDDEN_DISPLAY_ATTR)) continue;
      element.style.display = element.getAttribute(HIDDEN_DISPLAY_ATTR) ?? "";
      element.removeAttribute(HIDDEN_DISPLAY_ATTR);
    }
  }
  function getInjectedPanel(panel) {
    const existing = panel.querySelector(`:scope > .${INJECTED_PANEL_CLASS}`);
    if (existing instanceof HTMLElement) return existing;
    const injectedPanel = createElement("div", INJECTED_PANEL_CLASS);
    injectedPanel.hidden = true;
    panel.appendChild(injectedPanel);
    return injectedPanel;
  }
  function deactivateKanjiTab(entry) {
    const state = ensurePopupState(entry);
    if (!state.active) return;
    state.active = false;
    state.renderToken += 1;
    const button = entry.querySelector(`.${INJECTED_TAB_CLASS}`);
    button?.setAttribute("aria-selected", "false");
    const panel = getPanel(entry);
    if (!panel) return;
    const injectedPanel = panel.querySelector(`:scope > .${INJECTED_PANEL_CLASS}`);
    if (injectedPanel instanceof HTMLElement) injectedPanel.hidden = true;
    restoreNativePanelChildren(panel);
  }
  function bindNativeTabListeners(entry) {
    const nativeButtons = entry.querySelectorAll(`button[role="tab"]:not(.${INJECTED_TAB_CLASS})`);
    for (const button of Array.from(nativeButtons)) {
      if (nativeTabListeners.has(button)) continue;
      nativeTabListeners.add(button);
      button.addEventListener("click", () => deactivateKanjiTab(entry));
    }
  }
  function isNativeTabActive(button) {
    if (button.getAttribute("aria-selected") === "true") return true;
    if (button.classList.contains("-active") || button.classList.contains("-selected")) return true;
    const tabRoot = button.closest(".DictMediaTab, .UiDictMedia__nav__item");
    return Boolean(tabRoot?.classList.contains("-active") || tabRoot?.classList.contains("-selected"));
  }
  function forceNativeTabInactive(button) {
    button.setAttribute("aria-selected", "false");
    button.classList.remove("-active", "-selected", "active", "selected", "is-active", "is-selected");
    button.removeAttribute("data-active");
    button.removeAttribute("data-selected");
    const tabRoot = button.closest(".DictMediaTab, .UiDictMedia__nav__item");
    tabRoot?.classList.remove("-active", "-selected", "active", "selected", "is-active", "is-selected");
    tabRoot?.removeAttribute("data-active");
    tabRoot?.removeAttribute("data-selected");
  }
  function collectAncestorElements(element) {
    const ancestors = [];
    let node = element;
    while (node) {
      if (node instanceof HTMLElement) ancestors.push(node);
      if (node.parentNode) {
        node = node.parentNode;
        continue;
      }
      node = node instanceof ShadowRoot ? node.host : null;
    }
    return ancestors;
  }
  function isScrollableElement(element) {
    return element.scrollTop !== 0 || element.scrollLeft !== 0 || element.scrollHeight > element.clientHeight || element.scrollWidth > element.clientWidth;
  }
  function captureScrollState(scope) {
    const elementSet = new Set();
    for (const element of collectAncestorElements(scope)) elementSet.add(element);
    for (const element of Array.from(scope.querySelectorAll("*"))) {
      if (element instanceof HTMLElement) elementSet.add(element);
    }
    const elementSnapshots = Array.from(elementSet).filter(isScrollableElement).map((element) => ({
      element,
      scrollLeft: element.scrollLeft,
      scrollTop: element.scrollTop
    }));
    const windowScrollX = window.scrollX;
    const windowScrollY = window.scrollY;
    return () => {
      window.scrollTo(windowScrollX, windowScrollY);
      for (const snapshot of elementSnapshots) {
        if (!snapshot.element.isConnected) continue;
        snapshot.element.scrollLeft = snapshot.scrollLeft;
        snapshot.element.scrollTop = snapshot.scrollTop;
      }
    };
  }
  function restoreScrollAfterMigakuUpdate(restoreScroll) {
    restoreScroll();
    queueMicrotask(restoreScroll);
    window.requestAnimationFrame(restoreScroll);
    window.setTimeout(restoreScroll, 50);
  }
  function deactivateNativeTabsBeforeKanji(entry) {
    const nativeButtons = Array.from(entry.querySelectorAll(`button[role="tab"]:not(.${INJECTED_TAB_CLASS})`));
    const activeButtons = nativeButtons.filter(isNativeTabActive);
    for (const button of activeButtons) {
      if (button instanceof HTMLElement) button.click();
    }
    for (const button of nativeButtons) {
      forceNativeTabInactive(button);
    }
  }
  function renderLoading(panel, word) {
    panel.replaceChildren();
    panel.hidden = false;
    panel.appendChild(createElement("p", "UiCheckbox__labelText", `Loading kanji for ${word}...`));
  }
  function renderEmpty(panel, message) {
    panel.replaceChildren();
    panel.hidden = false;
    panel.appendChild(createElement("p", "UiCheckbox__labelText", message));
  }
  function createStatusLabel(leadingText, bodyText, title) {
    const label = createElement("div", "UiStatusLabel -accent-1 MPKT__statusLabel");
    const leadingContainer = createElement("div", "UiStatusLabel__leadingContainer");
    const leading = createElement(
      "span",
      "UiTypo UiTypo__smallCaption -emphasis -mgk-force-font-desktop",
      leadingText
    );
    const bodyContainer = createElement("div", "UiStatusLabel__bodyContainer");
    const body = createElement("span", "UiTypo UiTypo__smallCaption -mgk-force-font-desktop", bodyText);
    label.title = title;
    leadingContainer.appendChild(leading);
    bodyContainer.append(body, document.createComment(""));
    label.append(leadingContainer, bodyContainer);
    return label;
  }
  function createJishoKanjiUrl(character) {
    return `https://jisho.org/search/${encodeURIComponent(`${character} #kanji`)}`;
  }
  function renderRows(panel, rows) {
    panel.replaceChildren();
    panel.hidden = false;
    const list = createElement("div", "MPKT__list");
    panel.append(list);
    for (const row of rows) {
      const rowElement = createElement("section", "MPKT__row");
      const character = createElement("a", "MPKT__character", row.character);
      const content = createElement("div", "MPKT__content");
      const source = createElement("div", "MPKT__source" + (row.academy ? " -academy" : ""),
        row.academy ? "Kanji Academy" : "KanjiAPI");
      const heading = row.academy ? row.keyword || row.meaning : row.meanings?.slice(0, 5).join(", ");
      const meanings = createElement("p", "UiCheckbox__labelText MPKT__meanings",
        heading || (row.unavailable ? "No result. Open the character on Jisho or try again." : row.academy ? "" : "No meanings found"));
      const readings = createElement("div", "MPKT__readings");
      const chips = createElement("div", "MPKT__chips");
      character.href = createJishoKanjiUrl(row.character);
      character.target = "_blank";
      character.rel = "noopener noreferrer";
      character.title = `Open ${row.character} on Jisho`;
      if (row.onReadings?.length > 0) {
        readings.appendChild(createReadingLine("On", row.onReadings.join("・")));
      }
      if (row.kunReadings?.length > 0) {
        readings.appendChild(createReadingLine("Kun", row.kunReadings.join("・")));
      }
      if (row.strokeCount != null) {
        chips.appendChild(createStatusLabel("Strokes", String(row.strokeCount), `${row.strokeCount} strokes`));
      }
      if (row.jlpt != null) {
        chips.appendChild(createStatusLabel("JLPT", `N${row.jlpt}`, `JLPT N${row.jlpt}`));
      }
      if (row.grade != null) {
        chips.appendChild(createStatusLabel("Grade", String(row.grade), `Grade ${row.grade}`));
      }
      content.append(source, meanings);
      if (row.academy) {
        if (row.keyword && row.meaning && row.keyword.toLowerCase() !== row.meaning.toLowerCase()) {
          content.append(createElement("p", "MPKT__meaning", row.meaning));
        }
        if (row.components?.length) {
          const parts = createElement("div", "MPKT__parts");
          for (const component of row.components) parts.append(createElement("span", "MPKT__part", component));
          content.append(parts);
        }
        content.append(createElement("p", "MPKT__story", row.story));
      }
      if (readings.children.length > 0) content.appendChild(readings);
      if (chips.children.length > 0) content.appendChild(chips);
      rowElement.append(character, content);
      list.appendChild(rowElement);
    }
    if (!rows.some(r => r.academy) && !Object.keys(readAcademy().entries).length) {
      const hint = createElement("p", "MPKT__hint");
      if (IS_STUDY) {
        hint.textContent = syncing ? "Kanji Academy is loading. Reopen this tab in a moment." :
          "No Academy stories saved yet. In Tampermonkey, choose Refresh Kanji Academy.";
      } else {
        const link = createElement("a", "", "Open Migaku Study");
        link.href = "https://study.migaku.com/";
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        hint.append(link, " once to load your Kanji Academy stories.");
      }
      panel.append(hint);
    }
  }
  function createReadingLine(label, value) {
    const line = createElement("p", "");
    const labelElement = createElement("span", "MPKT__readingLabel", `${label}: `);
    const readingsElement = createElement("span", "UiTypo UiTypo__caption -gradient DyListItem__wordReading", value);
    line.append(labelElement, readingsElement);
    return line;
  }
  function popupParams(entry,word) {
    for (const a of entry.querySelectorAll('a[href*="/collection/word-cards"]')) {
      try {
        const query = lookupParams(new URL(a.href));
        if (query?.dictForm === word) return query;
      } catch { /* No usable link. */ }
    }
    const header = entry.querySelector('.UiDictEntry__header [data-mgk-term]');
    const secondary = header?.getAttribute('data-mgk-secondary') || header?.getAttribute('data-mgk-reading') || '';
    return {dictForm:word,secondary,language:'ja'};
  }
  function noteBlock(title,note) {
    const block = createElement('div','MPKT__note');
    block.append(createElement('strong','',title),createElement('div','',note));
    return block;
  }
  function applyNotes(panel,result,includeWords = true) {
    panel.querySelectorAll('.MPKT__note,.MPKT__edit').forEach(n => n.remove());
    const list = panel.querySelector('.MPKT__list');
    if (!list) return;
    if (includeWords) {
      const words = document.createDocumentFragment();
      for (const r of result?.rows || []) {
        if (!r.note) continue;
        const title = 'My word note · ' + (plain(r.title,80) || 'Card') + (r.id ? '  #' + r.id : '');
        words.append(noteBlock(title,r.note));
      }
      list.prepend(words);
    }
    for (const row of list.querySelectorAll('.MPKT__row')) {
      const ch = row.querySelector('.MPKT__character')?.textContent;
      const note = result?.kanjiNotes?.[ch];
      const content = row.querySelector('.MPKT__content');
      if (note) content.append(noteBlock('My Academy note · ' + ch,note));
      if (!result?.academy?.includes(ch)) continue;
      const edit = createElement('button','MPKT__edit', (note ? 'Edit' : 'Add') + ' Academy note' + (includeWords ? '' : ' in Study'));
      edit.type = 'button';
      edit.onclick = event => {
        event.stopPropagation();
        if (!event.isTrusted) return;
        if (includeWords) {
          openEditor(ch, value => {
            if (!row.isConnected) return;
            result.kanjiNotes[ch] = value;
            applyNotes(panel,result);
          });
        } else {
          const bus = new BroadcastChannel(VIEW_KEY);
          bus.postMessage({kind:'open-editor',owner:owner(),token:crypto.randomUUID(),ch});
          bus.close();
          edit.textContent = 'Switch to Study to edit · Refresh here after saving';
        }
      };
      content.append(edit);
    }
  }
  async function showKanjiTab(entry) {
    const state = ensurePopupState(entry);
    const panel = getPanel(entry);
    if (!panel) {
      return;
    }
    const word = getTargetWord(entry);
    const characters = extractUniqueKanji(word);
    const restoreScroll = captureScrollState(entry);
    deactivateNativeTabsBeforeKanji(entry);
    restoreScrollAfterMigakuUpdate(restoreScroll);
    const renderToken = state.renderToken + 1;
    state.active = true;
    state.word = word;
    state.renderToken = renderToken;
    const tabButton = entry.querySelector(`.${INJECTED_TAB_CLASS}`);
    tabButton?.setAttribute("aria-selected", "true");
    hideNativePanelChildren(panel);
    const injectedPanel = getInjectedPanel(panel);
    restoreScrollAfterMigakuUpdate(restoreScroll);
    if (!word) {
      renderEmpty(injectedPanel, "No selected word found in this popup.");
      return;
    }
    if (characters.length === 0) {
      renderEmpty(injectedPanel, `${word} does not contain kanji.`);
      return;
    }
    renderLoading(injectedPanel, word);
    if (IS_STUDY && !nextCheck) syncAcademy();
    const params = popupParams(entry,word);
    const lookup = IS_STUDY ? localLookup(params) : null;
    const rows = await fetchKanjiRows(characters);
    if (state.renderToken !== renderToken || !entry.isConnected) return;
    if (getTargetWord(entry) !== word) { deactivateKanjiTab(entry); return; }
    if (rows.length === 0) {
      renderEmpty(injectedPanel, `No kanji data found for ${word}.`);
      return;
    }
    renderRows(injectedPanel, rows);
    if (lookup) {
      const result = await lookup;
      if (state.renderToken !== renderToken || !state.active || !entry.isConnected ||
          getTargetWord(entry) !== word || popupParams(entry,word).secondary !== params.secondary) return;
      applyNotes(injectedPanel,result);
    } else {
      // Personal notes stay on the Study origin, including for third-party popups.
      const link = createElement('a','MPKT__notesLink','My notes in Migaku ↗');
      link.href = 'https://study.migaku.com/collection/word-cards?' + new URLSearchParams(params) + '#notes';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      injectedPanel.prepend(link);
    }
  }
  function createKanjiTab(entry) {
    const state = ensurePopupState(entry);
    const root = entry.getRootNode();
    if (root instanceof Document || root instanceof ShadowRoot) injectStyles(root);
    const navList = entry.querySelector(NAV_LIST_SELECTOR);
    if (!(navList instanceof HTMLElement)) {
      return null;
    }
    const existing = entry.querySelector(`.${INJECTED_TAB_CLASS}`);
    if (existing instanceof HTMLElement) {
      return existing;
    }
    const panel = getPanel(entry);
    if (!panel) {
      return null;
    }
    const item = createElement("li", "UiDictMedia__nav__item MPKT__navItem");
    const wrapper = createElement("div", "DictMediaTab");
    const button = createElement("button", `UiButton -flat -icon-only -icon-left DictMediaTab__button ${INJECTED_TAB_CLASS}`);
    const iconContainer = createElement("div", "UiButton__icon");
    const icon = createElement("span", "MPKT__icon", "漢");
    const text = createElement("div", "UiButton__text");
    button.type = "button";
    button.title = "Explain kanji in this word";
    button.setAttribute("aria-label", "Explain kanji in this word");
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", "false");
    button.setAttribute("aria-controls", panel.id || `mpkt-panel-${state.id}`);
    if (!panel.id) panel.id = `mpkt-panel-${state.id}`;
    button.addEventListener("click", (event) => {
      // Only a user action can display course content inside a website.
      if (!event.isTrusted) return;
      event.preventDefault();
      event.stopPropagation();
      showKanjiTab(entry).catch((error) => {
        const injectedPanel = panel ? getInjectedPanel(panel) : null;
        if (injectedPanel) renderEmpty(injectedPanel, "Could not load kanji data.");
      });
    });
    iconContainer.appendChild(icon);
    button.append(iconContainer, text);
    wrapper.appendChild(button);
    item.appendChild(wrapper);
    navList.appendChild(item);
    return button;
  }
  // Keep the native tab list and its keyboard numbering unchanged.
  function grammarButton(entry) {
    const nav = entry.querySelector(NAV_LIST_SELECTOR);
    if (!nav) return null;
    return Array.from(nav.querySelectorAll('button,[role="tab"]')).find(btn => {
      const label = [btn.getAttribute('aria-label'),btn.title,btn.dataset.tab,btn.textContent].join(' ');
      if (!/gpt[-_ ]?grammar|sentence[-_ ]?breakdown|break down (?:the )?sentence|satzanalyse|文法解説|文の分解/i.test(label)) return false;
      for (let n = btn; n && n !== nav; n = n.parentElement) {
        if (n.hidden || n.style.display === 'none' || n.getAttribute('aria-hidden') === 'true') return false;
      }
      return true;
    }) || null;
  }
  function showResult(entry) {
    // Limit scrolling to the dictionary itself. Never scroll the video page.
    const panel = getPanel(entry), popup = entry.closest('.UiPopupDict');
    if (!panel?.isConnected || !popup) return;
    for (let node = panel.parentElement; node && popup.contains(node); node = node.parentElement) {
      if (node.scrollHeight <= node.clientHeight || !/auto|scroll/.test(getComputedStyle(node).overflowY)) continue;
      const frame = node.getBoundingClientRect(), box = panel.getBoundingClientRect();
      if (box.top > frame.bottom - Math.min(115,frame.height/3) || box.top < frame.top) {
        node.scrollTop += box.top - frame.top - 10;
      }
    }
  }
  const observedMenus = new WeakSet();
  function addShortcuts(entry) {
    const tab = entry.querySelector('.' + INJECTED_TAB_CLASS);
    if (!tab) return;
    const nav = tab.closest(NAV_LIST_SELECTOR);
    if (nav && !observedMenus.has(nav)) {
      // Migaku can enable a tab by changing its display style in place.
      new MutationObserver(scheduleScan).observe(nav, {
        subtree:true, attributes:true, attributeFilter:['style','hidden','disabled','aria-hidden']
      });
      observedMenus.add(nav);
    }
    const header = entry.querySelector('.UiDictEntry__header');
    let bar = entry.querySelector('.MPKT__shortcuts');
    if (!bar) {
      bar = createElement('div','MPKT__shortcuts');
      bar.setAttribute('role','group');
      bar.setAttribute('aria-label','Dictionary shortcuts');
      const kanji = createElement('button','MPKT__quickKanji','漢  Kanji');
      const ai = createElement('button','MPKT__quickAI','AI sentence breakdown');
      kanji.type = ai.type = 'button';
      bar.append(kanji,ai);
      bar.addEventListener('click', event => {
        if (!event.isTrusted) return;
        const button = event.target.closest('button');
        if (!button || button.disabled) return;
        event.preventDefault();
        event.stopPropagation();
        if (button === kanji) {
          showKanjiTab(entry).catch(() => {
            const panel = getPanel(entry);
            if (panel) renderEmpty(getInjectedPanel(panel),'Could not load kanji data.');
          });
        } else {
          const native = grammarButton(entry);
          if (!native || native.disabled || native.getAttribute('aria-disabled') === 'true') return;
          deactivateKanjiTab(entry);
          native.click();
        }
        const word = getTargetWord(entry);
        setTimeout(() => {
          if (entry.isConnected && word === getTargetWord(entry)) showResult(entry);
        },100);
      });
    }
    if (header) {
      if (header.nextElementSibling !== bar) header.after(bar);
    } else if (bar.parentElement !== entry) entry.prepend(bar);
    const ai = bar.lastElementChild, native = grammarButton(entry);
    ai.disabled = !native || native.disabled || native.getAttribute('aria-disabled') === 'true';
    ai.title = ai.disabled ? 'Sentence breakdown is unavailable for this entry' : 'Open Migaku’s AI sentence breakdown';
    const active = tab.getAttribute('aria-selected') === 'true';
    bar.firstElementChild.setAttribute('aria-pressed',String(active));
    ai.setAttribute('aria-pressed',String(!active && !!native && isNativeTabActive(native)));
    for (const b of bar.children) b.setAttribute('aria-controls',tab.getAttribute('aria-controls'));
  }
  function scanPopups() {
    const roots = observedRoots.keys();
    const popups = queryAllAcrossRoots(POPUP_SELECTOR, roots);
    for (const popup of popups) {
      const entries = Array.from(popup.querySelectorAll(ENTRY_SELECTOR));
      const targets = entries.length > 0 ? entries : [popup];
      for (const target of targets) {
        const current = popupStates.get(target);
        if (current?.active && current.word !== getTargetWord(target)) deactivateKanjiTab(target);
        createKanjiTab(target);
        addShortcuts(target);
        bindNativeTabListeners(target);
      }
    }
  }
  function scheduleScan() {
    if (scanTimer !== void 0) return;
    scanTimer = window.setTimeout(() => {
      scanTimer = void 0;
      scanPopups();
    }, 100);
  }
  function start() {
    if (!document.body) {
      window.addEventListener("DOMContentLoaded", start, { once: true });
      return;
    }
    registerWordOwner();
    monitorStudy();
    observeRoot(document);
    window.addEventListener("keydown", (event) => {
      if (event.key === "Shift" && !event.repeat) {
        discoverAll();
      }
    });
    document.addEventListener("visibilitychange", discoverAll);
    window.setInterval(discoverAll, 15000);
    discoverAll();
  }
  if (maybeWordViewer()) return;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once:true});
  else start();

})();
