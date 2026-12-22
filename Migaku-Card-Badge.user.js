// ==UserScript==
// @name         Migaku Card Badge
// @namespace    local.migaku.card-badge
// @version      1.5.3
// @description  Show review history on card backs and find leeches and track selected words in Collection.
// @icon         https://study.migaku.com/favicon.ico
// @license      GPL-3.0
// @homepageURL  https://github.com/final-cymbal/migaku-userscripts
// @updateURL    https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/Migaku-Card-Badge.user.js
// @downloadURL  https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/Migaku-Card-Badge.user.js
// @match        https://study.migaku.com/*
// @noframes
// @run-at       document-idle
// @grant        unsafeWindow
// @grant        GM_getResourceText
// @resource     sqlite https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/sql-asm.js#sha256=c83beac167ae9c1af075449555b1db68b24b5280d0fc65c1f7ac4d1cd103459d
// ==/UserScript==

// Migaku Card Badge. Copyright (C) 2026 final-cymbal contributors.
// Distributed under the GNU General Public License, version 3, without warranty.
// The full license follows the code. Bundled libraries retain their own notices.
// Source and build instructions: https://github.com/final-cymbal/migaku-userscripts

(() => {
  'use strict';
  // The dot describes recent performance. The two numbers count all graded attempts.
  const EASY = 0.85, HARD_BELOW = 0.70, MIN_ATTEMPTS = 5;
  const page = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  const hostId = 'mgk-review-badge';
  if (document.getElementById(hostId)) return;

  // Access the active study store only. Text matching would mix up similar cards.
  function studyStore() {
    try {
      const app = page.document.getElementById('app')?.__vue_app__;
      return app?.config?.globalProperties?.$pinia?._s?.get('study');
    } catch { return null; }
  }

  function cardId(value) {
    if (typeof value === 'number' && !Number.isSafeInteger(value)) return null;
    return /^-?\d+$/.test(String(value)) ? String(value) : null;
  }

  function studyDay() {
    const d = new Date();
    if (d.getHours() < 4) d.setDate(d.getDate() - 1);
    return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2020, 0, 1)) / 86400000);
  }

  // Read only the first saved SRS database, just as Migaku Custom Stats does.
  // Never create a database on a device which has not synced yet.
  function readSnapshot() {
    return new Promise((resolve, reject) => {
      const open = indexedDB.open('srs');
      open.onupgradeneeded = () => open.transaction.abort();
      open.onblocked = open.onerror = () => reject(new Error('sync'));
      open.onsuccess = () => {
        const db = open.result;
        try {
          const tx = db.transaction('data', 'readonly');
          const q = tx.objectStore('data').getAll(undefined, 1);
          tx.onabort = () => reject(new Error('sync'));
          tx.oncomplete = () => {
            const data = q.result[0]?.data;
            if (data instanceof Uint8Array && data.byteLength) resolve(data);
            else if (data instanceof ArrayBuffer && data.byteLength) resolve(new Uint8Array(data));
            else reject(new Error('sync'));
          };
        } catch { reject(new Error('sync')); }
        finally { db.close(); }
      };
    });
  }

  // Only Collection requests a text index. The worker exits after each snapshot.
  function workerMain() {
    function collectionIndex(db, lang) {
      const columns = table => new Set((db.exec('PRAGMA table_info(' + table + ')')[0]?.values || [])
        .map(row => String(row[1]).toLowerCase()));
      const card = columns('card'), word = columns('CardWordRelation'), deckColumns = columns('deck');
      const courseDeck = deckColumns.has('learningmaterialid') ? 'COALESCE(d.learningMaterialId,0) != 0' : '0';
      const field = (name, fallback = "''") => card.has(name.toLowerCase()) ? 'c."' + name + '"' : fallback;
      const words = ['cardid','dictform'].every(key => word.has(key));
      const relation = (name, fallback = "''") => word.has(name.toLowerCase()) ? name : fallback;
      const includeWords = words && lang === 'ja';
      const text = ['targetWord','primary','title','sentence','secondary','pronunciation']
        .filter(key => card.has(key.toLowerCase())).map(key => 'substr(' + field(key) + ',1,500)');
      const sql = `
        SELECT CAST(c.id AS TEXT), CAST(d.id AS TEXT), d.name, d.lang, ${field('suspended', '0')},
               ${field('relatedLessonId',field('lessonId'))}, ${courseDeck}, ${words ? 'w.terms' : "''"},
               ${includeWords ? 'w.relations' : "''"}${text.length ? ',' + text.join(',') : ''}
        FROM card c JOIN deck d ON d.id = c.deckId
        ${words ? `LEFT JOIN (
          SELECT cardId, substr(group_concat(dictForm ${word.has('secondary') ? "|| ' ' || COALESCE(secondary,'')" : ''}, ' · '),1,1000) AS terms
            ${includeWords ? `, json_group_array(json_array(dictForm,${relation('secondary')},
              ${relation('partOfSpeech')},${relation('isTargetWord','0')})) AS relations` : ''}
          FROM CardWordRelation WHERE ${relation('del','0')} = 0 AND ${relation('seedDel','0')} = 0
            ${includeWords && word.has('language') ? "AND language = 'ja'" : ''}
          GROUP BY cardId
        ) w ON c.id = w.cardId` : ''}
        WHERE c.del = 0 AND d.del = 0 AND ${field('seedDel','0')} = 0
          AND (? = '' OR d.lang = ?)`;
      const result = db.exec(sql, [lang, lang])[0]?.values || [];
      return new Map(result.map(([id, deck, name, language, suspended, lesson, course, terms, relations, ...fields]) =>
        [id, { deck, name, language, suspended:!!suspended, course:!!course || !!Number(lesson), lesson:Number(lesson) || null,
          terms:terms || '', relations, fields:fields.filter(f => typeof f === 'string' && f.trim()) }]));
    }

    self.onmessage = async ({ data: {bytes: data, collection, lang} }) => {
      let db, step = 'unpack';
      try {
        let bytes = data;
        if (bytes[0] !== 83 || bytes[1] !== 81) {
          const format = bytes[0] === 31 && bytes[1] === 139 ? 'gzip' : 'deflate';
          const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream(format));
          bytes = new Uint8Array(await new Response(stream).arrayBuffer());
        }
        step = 'sqlite';
        const SQL = await initSqlJs();
        db = new SQL.Database(bytes);
        db.run('PRAGMA query_only = ON');
        step = 'schema';
        const cols = new Set(db.exec('PRAGMA table_info(review)')[0].values.map(r => String(r[1]).toLowerCase()));
        const time = ['created', 'timestamp', 'reviewtime'].find(k => cols.has(k));
        const tie = cols.has('id') ? 'id' : 'rowid';
        const order = ['day', time, tie].filter(Boolean).join(', ');
        const rows = db.exec(`
          WITH graded AS (
            SELECT cardId, day, type FROM review
            WHERE del = 0 AND type IN (1, 2)
            ORDER BY ${order}
          ), stats AS (
            SELECT cardId,
              SUM(type = 2) AS passes, SUM(type = 1) AS fails,
              MAX(CASE WHEN type = 1 THEN day END) AS lastFail,
              substr(group_concat(type, ''), -10) AS recent
            FROM graded GROUP BY cardId
          )
          SELECT CAST(c.id AS TEXT), c.interval, COALESCE(s.passes, 0), COALESCE(s.fails, 0),
                 s.lastFail, COALESCE(s.recent, '')
          FROM card c LEFT JOIN stats s ON c.id = s.cardId WHERE c.del = 0
        `)[0]?.values || [];
        if (collection) {
          const index = collectionIndex(db, lang);
          const reviewed = rows.filter(r => (r[2] || r[3]) && index.has(r[0]));
          for (const row of reviewed) row.push(index.get(row[0]));
          self.postMessage({ rows:reviewed });
        } else self.postMessage({ rows });
      } catch { self.postMessage({ error: step }); }
      finally { db?.close(); self.close(); }
    };
  }

  async function load(session) {
    let url, timer;
    try {
      const bytes = await readSnapshot();
      if (session !== active) return;
      const lib = GM_getResourceText('sqlite');
      if (!lib) throw new Error('library');
      const code = new Blob([lib, '\n;(', workerMain.toString(), ')();'], {type: 'text/javascript'});
      url = URL.createObjectURL(code);
      const rows = await new Promise((resolve, reject) => {
        const worker = session.worker = new Worker(url);
        session.cancel = () => reject(new Error('cancelled'));
        timer = setTimeout(() => reject(new Error('timeout')), 45000);
        worker.onerror = () => reject(new Error('worker'));
        worker.onmessage = e => e.data.error ? reject(new Error(e.data.error)) : resolve(e.data.rows);
        worker.postMessage({bytes, collection:!!session.collection, lang:session.lang}, [bytes.buffer]);
      });
      if (session !== active) return;
      session.cards = new Map(rows.map(row => [row[0], row]));
    } catch (e) {
      if (session !== active) return;
      session.error = ['sync', 'unpack', 'sqlite', 'schema', 'library', 'timeout', 'worker'].includes(e.message) ? e.message : 'load';
    } finally {
      clearTimeout(timer);
      session.worker?.terminate();
      session.worker = session.cancel = null;
      if (url) URL.revokeObjectURL(url);
      if (session === active) schedule();
    }
  }

  function summary(row, history, start, today, currentInterval) {
    let [id, interval, yes, no, lastFail, recent] = row;
    let changed = false;
    // The local snapshot predates these in-session grades. Replaying only
    // post-snapshot entries handles Undo without modifying any Migaku data.
    for (let i = start; i < history.length; i++) {
      const entry = history[i];
      if (!entry || String(entry.cardId) !== id || !['REVIEW', 'LAPSE'].includes(entry.type)) continue;
      if (entry.result === 'PASS') { yes++; recent += '2'; }
      else if (entry.result === 'FAIL') { no++; recent += '1'; lastFail = today; }
      else continue;
      changed = true;
    }
    recent = recent.slice(-10);
    if (Number.isFinite(currentInterval)) interval = currentInterval;
    else if (changed) interval = null;
    const rate = recent.split('2').length - 1;
    const ratio = rate / Math.max(1, recent.length);
    const level = recent.length < MIN_ATTEMPTS ? 'neutral' : ratio >= EASY ? 'easy' : ratio < HARD_BELOW ? 'hard' : 'medium';
    const label = { neutral: recent.length ? 'Early days' : 'New', easy: 'Easy', medium: 'Moderate', hard: 'Hard' }[level];
    const total = yes + no;
    const days = lastFail === null ? null : Math.max(0, today - lastFail);
    const miss = days === null ? 'Never' : days === 0 ? 'Today' : days === 1 ? 'Yesterday' : days + ' days ago';
    const gap = !(interval > 0) ? '—' : interval < 1 ? '< 1 day' : Math.round(interval) === 1 ? '1 day' : Math.round(interval) + ' days';
    const pct = total ? Math.round(100 * yes / total) + '%' : '—';
    return { level, label, yes, no, recent, rate, miss, gap, pct };
  }

  const host = document.createElement('div');
  host.id = hostId;
  // A shadow root keeps the page's styles and the badge's styles independent.
  const ui = host.attachShadow({mode:'open'});
  ui.innerHTML = `
    <style>
      :host {
        all:initial; position:fixed !important; z-index:40 !important; display:block; width:max-content; height:max-content;
        font: 500 13px/1.35 Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums;
        color:#f8f8ff; user-select:none; --yes:#54e2b9; --no:#ff849a; --dot:#acafc9;
        --muted:#bcbfd8; --border:1px solid #ffffff24;
      }
      :host([data-level=easy]) { --dot:var(--yes) }
      :host([data-level=medium]) { --dot:#ffc675 }
      :host([data-level=hard]) { --dot:var(--no) }

      button { appearance:none; border:var(--border); background:#10132df2; color:inherit; font:inherit;
        font-size:12px; font-weight:650; border-radius:20px; cursor:pointer; padding:0 10px;
        display:flex; align-items:center; gap:7px; height:27px; box-shadow:0 2px 6px #05061a14;
        white-space:nowrap; touch-action:manipulation; }
      button:hover { border-color:#ffffff55 }
      button:focus-visible { outline:2px solid #afaaff; outline-offset:2px }
      .light { display:block; width:8px; height:8px; border-radius:50%; background:var(--dot) }
      .counts { display:flex; align-items:center; gap:4px }
      .divider { height:11px; width:1px; background:#ffffff30; margin:0 3px }
      .check,.cross { font:bold 13px/1 Arial,sans-serif }
      .check { color:var(--yes) } .cross { color:var(--no) }
      aside { display:none; position:absolute; top:100%; padding-top:7px; right:0; width:min(240px,calc(100vw - 60px)) }
      :host([data-open]) aside {display:block}
      :host([data-outside]) aside {right:auto; left:100%; top:0; padding:0 0 0 24px; box-sizing:content-box}
      section { border-radius:16px; border:var(--border); background:#121530; box-shadow:0 9px 26px #05061a4d; padding:14px 15px }
      header,.line,.legend { display:flex; justify-content:space-between; align-items:center; gap:8px }
      header { margin-bottom:11px; font-weight:700; font-size:14px }
      strong { color:var(--dot); font-size:12px }
      .line { color:var(--muted); margin:5px 0; font-size:12px }
      b { color:#fff; font-weight:600 }
      .legend { border-top:var(--border); margin-top:12px; padding-top:10px; color:var(--muted); font-size:11px }
      .marks { display:flex; gap:4px; margin-top:8px }
      .marks span { width:17px; height:17px; border-radius:50%; display:grid; place-items:center;
        background:#54e2b91f; font:bold 11px/1 Arial,sans-serif; color:var(--yes) }
      .marks .miss { background:#ff849a22; color:var(--no) }
      p { font-size:11px; line-height:1.45; color:var(--muted); margin:9px 0 0 }
      [hidden] {display:none!important}
      @media(max-width:620px) {

        button {height:24px; padding:0 8px; font-size:11px; gap:5px}
      }
    </style>
    <button type="button" aria-expanded="false" aria-controls="details">
      <span class="light"></span>
      <span class="counts"><span class="check">✓</span><span id="yes"></span><span class="divider"></span><span class="cross">✕</span><span id="no"></span></span>
      <span id="status" hidden></span>
    </button>
    <aside id="details"><section>
      <header>Card history <strong id="level"></strong></header>
      <div id="stats">
        <div class="line">Pass rate <b id="pct"></b></div>
        <div class="line">Interval <b id="gap"></b></div>
        <div class="line">Last miss <b id="miss"></b></div>
        <div id="trail">
          <div class="legend"><span id="recent"></span><span>Latest →</span></div>
          <div class="marks" aria-hidden="true"></div>
        </div>
      </div>
      <p></p>
    </section></aside>`;
  const el = selector => ui.querySelector(selector);
  const button = el('button');
  let pinned = false, closeTimer, retry = false;
  function showDetails(visible) {
    clearTimeout(closeTimer);
    if (visible && host.isConnected) {
      // Prefer the empty margin on wide screens. Check for clipping containers.
      const bounds = host.getBoundingClientRect();
      let edge = document.documentElement.clientWidth;
      for (let n = host.parentElement; n && n !== document.body; n = n.parentElement) {
        if (getComputedStyle(n).overflowX !== 'visible') edge = Math.min(edge, n.getBoundingClientRect().right);
      }
      host.toggleAttribute('data-outside', edge - bounds.right >= 280);
    }
    host.toggleAttribute('data-open', visible);
    button.setAttribute('aria-expanded', String(visible));
  }
  function dismiss() { pinned = false; showDetails(false); }
  host.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') showDetails(true); });
  host.addEventListener('pointerleave', () => {
    if (!pinned) closeTimer = setTimeout(dismiss, 115);
  });
  document.addEventListener('pointerdown', e => {
    if (host.hasAttribute('data-open') && !e.composedPath().includes(host)) dismiss();
  }, true);
  // Do not turn a tap on the badge into a card flip or swipe.
  for (const type of ['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','dblclick']) {
    host.addEventListener(type, e => e.stopPropagation());
  }
  button.addEventListener('focus', () => { if (button.matches(':focus-visible')) showDetails(true); });
  button.addEventListener('blur', () => { if (!pinned || button.matches(':focus-visible')) dismiss(); });
  button.addEventListener('click', e => {
    if (retry) { reset(); schedule(); return; }
    pinned = !pinned;
    showDetails(pinned);
    if (e.detail) button.blur();
  });
  button.addEventListener('keydown', e => {
    if (e.key === 'Tab') dismiss();
    if (e.key === 'Escape') { e.stopPropagation(); dismiss(); button.blur(); }
    if (e.key === 'Enter' || e.key === ' ') e.stopPropagation();
  });

  function draw(info, status, message) {
    retry = !info && status !== '…';
    host.dataset.level = info?.level || 'neutral';
    el('.counts').hidden = !info;
    el('#stats').hidden = !info;
    el('#status').hidden = !!info;
    el('#status').textContent = status || '';
    el('#level').textContent = info?.label || '';
    if (!info) {
      el('p').textContent = message;
      button.setAttribute('aria-label', message);
      return;
    }
    for (const field of ['yes','no','pct','gap','miss']) el('#' + field).textContent = info[field];
    const n = info.recent.length;
    el('#trail').hidden = !n;
    el('#recent').textContent = info.rate + ' of last ' + n + ' passed';
    el('.marks').replaceChildren(...Array.from(info.recent, result => {
      const mark = document.createElement('span');
      mark.textContent = result === '2' ? '✓' : '✕';
      if (result !== '2') mark.className = 'miss';
      return mark;
    }));
    el('p').textContent = n < MIN_ATTEMPTS ? 'Difficulty appears after ' + MIN_ATTEMPTS + ' graded attempts.' :
      'Totals include retries. The dot uses the last ' + n + ' graded attempts.';
    button.setAttribute('aria-label', info.label + '. ' + info.yes + ' passed, ' + info.no + ' failed. Show card history.');
  }
  // Optional title enrichment uses the same already-loaded module as Collection.
  // Never send card contents to a remote service. SQL-only results stay usable
  // if the site changes its search interface or disallows page scripts.
  // Run only inside the active app. Safari may have dropped the initial
  // resource timing entries by the time a user opens a long study session.
  async function studyModule() {
    if (location.origin !== 'https://study.migaku.com') return;
    const valid = /^https:\/\/study\.migaku\.com\/assets\/ApiWeb-[\w-]+\.js$/;
    const links = Array.from(document.querySelectorAll('link[rel="modulepreload"]'), el => el.href);
    const url = [...(performance.getEntriesByType?.('resource') || []).map(e => e.name),...links]
      .reverse().find(x => valid.test(x));
    if (url) return url;
    // Use the import table of this page's own hashed build, never a hard-coded release.
    const main = Array.from(document.scripts, s => s.src).find(x =>
      /^https:\/\/study\.migaku\.com\/assets\/index-[\w-]+\.js$/.test(x));
    if (!main) return;
    const response = await fetch(main,{cache:'force-cache',mode:'same-origin',redirect:'error'});
    if (!response.ok || !response.body) return;
    const reader = response.body.getReader(), decoder = new TextDecoder();
    let prefix = '';
    try {
      while (prefix.length < 16384) {
        const {value,done} = await reader.read();
        if (done) break;
        prefix += decoder.decode(value.subarray(0,16384),{stream:true});
        const asset = prefix.match(/['"](?:\.\/|\/?assets\/)(ApiWeb-[\w-]+\.js)['"]/);
        if (asset) return new URL(asset[1],main).href;
      }
    } finally { reader.cancel().catch(() => {}); }
  }
  function studyScript(action) {
    return '(()=>{' + studyModule.toString() + ';(' + action.toString() + ')(document.currentScript)})()';
  }

  // BEGIN shared tracking (generated from tools/tracking.js)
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
  // END shared tracking

  // Load just the selected card. Never infer a trackable word from its title or ID.
  async function collectionWords(channel) {
    const reply=data=>channel.dispatchEvent(new CustomEvent('mpkt-words',{detail:JSON.stringify(data)}));
    const unavailable=why=>reply({error:'Card unavailable. '+why});
    try {
      const input=JSON.parse(channel.dataset.selection);
      const {id,deck,path}=input;
      const valid=()=>!channel.dataset.cancel && location.pathname===path &&
        /^\/collection(?:\/(?:deck|course)\/[^/]+)?\/?$/.test(path) &&
        !!document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected="ja"]');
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
      const c=hit?.card, course=hit ? hit.type==='CourseCard' : input.course;
      const accessible=x=>x && !x.del && !x.seedDel && !x.isLocked &&
        (x.deckId==null || String(x.deckId)===String(deck)) && (!x.language || x.language==='ja');
      if (!valid()) return unavailable('Collection changed. Reopen Track.');
      if ((hit && (!accessible(c) || hit.isLocked)) || (course && !c?.isSample && user?.isFreeTrial))
        return unavailable('Migaku reports a locked, removed or moved card.');
      if ((input.course && !course) || (hit && !course && hit.type!=='CustomCard'))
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
      if (!words.length) return reply({error:'No Japanese dictionary words found on this card.'});
      await individuals(api);
      const stamp=JSON.stringify([id,deck,course,[...targets],[...sentences]]);
      if (!valid() || (input.word && stamp!==input.stamp)) return unavailable('The card changed. Reopen Track.');
      const result=await resolve(api,input,valid);
      reply(input.word ? result : {...result,stamp,sentence:[...sentences].join('\n')});
    } catch { reply({error:'Could not verify this card or its tracking. Refresh Card stats and try again.'}); }
  }

  async function collectionTitles(channel) {
    const send = rows => channel.dispatchEvent(new CustomEvent('mgk-titles', {detail:JSON.stringify(rows)}));
    try {
      const url = await studyModule();
      if (!url || !document.getElementById('app')?.__vue_app__) return;
      const {default: api} = await import(url);
      const lang = channel.dataset.lang;
      const user = document.getElementById('app').__vue_app__.config?.globalProperties?.$pinia?._s?.get('user');
      const one = channel.dataset.cardId;
      // Course summaries contain the titles, lesson mapping and lock state
      // missing from many SearchResultCard rows. Read once per reviewed deck.
      const decks=one ? (channel.dataset.course==='yes' ? [channel.dataset.deck] : []) :
        JSON.parse(channel.dataset.decks || '[]');
      for (const value of decks) {
        const deck=Number(value);
        if (!Number.isSafeInteger(deck) || !deck || channel.dataset.stop) continue;
        try {
          const items=await api.DeckMgr_getCourseItemsSummary({id:deck});
          if (channel.dataset.stop) return;
          const rows=[], lockedLessons=new Set();
          let lesson;
          for (const row of items || []) {
            if (row.isLesson || row.lesson) {
              lesson=row.lesson?.id ?? row.id;
              if (row.isLocked || row.lesson?.isLocked) lockedLessons.add(String(lesson));
              continue;
            }
            const c=row.card;
            if (!c || (c.deckId!=null && Number(c.deckId)!==deck)) continue;
            const id=String(c.id ?? c.cardId);
            if (one && id!==one) continue;
            const related=c.relatedLessonId || c.lessonId || row.lessonIdForCard || lesson;
            if (row.isLocked || c.isLocked || c.del || c.seedDel || lockedLessons.has(String(related)) ||
                (user?.isFreeTrial && !c.isSample)) {
              rows.push([id,true,null,null,deck]);
            } else if (c.isLocked===false || c.isLocked===0 || c.isSample || user?.isFreeTrial===false) {
              rows.push([id,true,[c.title,c.subtitle].filter(x=>typeof x==='string'),related,deck]);
            }
          }
          if (rows.length) {
            send(rows);
            if (one) return;
          }
        } catch { /* Search and exact card lookup remain available. */ }
      }
      const limit = 500;
      for (let offset = 0; offset < 100000 && !channel.dataset.stop; offset += limit) {
        const hits = await api.CardMgr_search({query:'', queryField:'', kind:one ? 'CARD_IDS' : 'ALL',
                                               ...(one ? {cardIds:[Number(one)]} : {}), deckIds:[],
                                               typeIds:[], offset, limit, lang});
        if (!Array.isArray(hits) || channel.dataset.stop) return;
        const rows = [];
        for (const hit of hits) {
          const c = hit?.card;
          if (!c || !['CustomCard','CourseCard'].includes(hit.type)) continue;
          const cid = String(c.cardId ?? c.id);
          if (one && cid !== one) continue;
          const course = hit.type === 'CourseCard';
          // Mirror Collection's sample/free-trial check. An unknown access state
          // is not sufficient to open a non-sample course item.
          const allowed = c.isSample || (!user?.isFreeTrial &&
            (c.isLocked === false || c.isLocked === 0 || (user?.isFreeTrial === false && user.subscriptionTierInitialized !== false)));
          if (hit.isLocked || c.isLocked || c.del || c.seedDel || (course && user?.isFreeTrial && !c.isSample)) {
            rows.push([cid,course,null,null,c.deckId]);
            continue;
          }
          // An uninitialized account or missing flag is not an explicit lock.
          if (course && !allowed) continue;
          const values = [c.targetWord, c.primary, c.secondary].filter(v => typeof v === 'string').map(v => v.slice(0,500));
          rows.push([cid,course,values,c.relatedLessonId || c.lessonId,c.deckId]);
        }
        send(rows);
        if (one || hits.length < limit) return;
        await new Promise(resolve => setTimeout(resolve, 25));
      }
    } catch { /* Local word relations, deck and card ID remain available. */ }
  }

  const finder = document.createElement('div');
  finder.id = 'mgk-card-finder';
  const panel = finder.attachShadow({mode:'open'});
  panel.innerHTML = `
    <style>
      :host{all:initial;color-scheme:dark;font:14px/1.45 system-ui,sans-serif;color:#f8f8ff}
      *{box-sizing:border-box}
      button,select,input{font:inherit;color:inherit;background:#26294f;border:1px solid #444873;border-radius:9px;padding:8px 12px}
      button{cursor:pointer;font-weight:600}
      button:hover:not(:disabled),button[aria-pressed=true]{background:#44447a}
      button[aria-pressed=true]{border-color:#a29aff}
      button:disabled{opacity:.42;cursor:default}
      :focus-visible{outline:2px solid #b8acff;outline-offset:1px}
      #launch[hidden]{display:none!important}
      #launch{position:fixed;right:22px;bottom:88px;z-index:1020;border-radius:30px;padding:10px 17px;
        background:#242548;box-shadow:0 6px 20px #0005;color:#fff;display:flex;align-items:center;gap:8px}
      svg{color:#61e5c4}
      dialog{background:#161733;color:inherit;border:1px solid #3b3e67;border-radius:20px;
        box-shadow:0 20px 70px #0007;width:min(1080px,96vw);max-width:96vw;
        height:min(820px,93dvh);max-height:93dvh;padding:0;margin:auto;overflow:auto}
      dialog[open]{display:flex;flex-direction:column}
      dialog::backdrop{background:#06031bc9}
      header,footer,.row{display:flex;gap:9px;align-items:center;flex-wrap:wrap}
      header{padding:18px 22px 10px}
      h2{margin:0 auto 0 0;font-size:21px;letter-spacing:-.4px}
      #close{font-size:22px;line-height:1;height:38px;width:38px;padding:0}
      .filters{padding:4px 22px 12px;display:grid;gap:11px}
      #search{flex:2;min-width:170px} #deck{flex:1;min-width:126px;max-width:100%}
      label{font-size:13px;font-weight:500;display:flex;align-items:center;gap:6px;color:#d0d2f2}
      input[type=number]{width:72px;padding:6px 7px} input[type=checkbox]{accent-color:#ada4ff}
      p,small,#count{color:#b4b8dd;font-size:13px;margin:0}
      .list{overflow:auto;flex:1;min-height:145px;border-block:1px solid #34365b;overscroll-behavior:contain}
      table{border-collapse:separate;border-spacing:0;width:100%;font-variant-numeric:tabular-nums}
      th,td{text-align:right;white-space:nowrap;padding:11px 13px}
      th{position:sticky;top:0;background:#24264b;z-index:1;font-size:13px;color:#ccceee}
      th:first-child,td:first-child{text-align:left;padding-left:22px}
      th:last-child,td:last-child{padding-right:22px}
      th button{background:transparent;padding:4px;border:none}
      th[aria-sort] button{color:#fff;background:#46497b;padding-inline:8px}
      td{border-bottom:1px solid #2c2e50}
      td:first-child{max-width:clamp(195px,29vw,375px);white-space:normal;overflow-wrap:anywhere}
      .card-actions{display:flex;align-items:center;gap:6px;justify-content:space-between}
      .card-actions .open-card{min-width:0}
      .card-actions .track-word{flex:none;padding:6px 10px;font-size:13px;border-radius:12px;
        background:#1b444a;color:#a6f5e1;border-color:#469f91;min-height:34px}
      .card-actions .track-word:hover{background:#245860}
      td .open-card{font-size:16px;font-weight:600;display:block}
      .open-card{color:#c6c2ff;text-align:left;border:0;padding:3px 0;background:none;white-space:normal;overflow-wrap:anywhere;width:100%}
      .open-card:hover:not(:disabled){color:white;background:none;text-decoration:underline}
      #notice{color:#ffcb84}
      small{display:block;margin-top:3px;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
      tbody tr:hover{background:#22244a}
      .yes,.easy{color:#60e1c0}.no,.hard{color:#ff879d}.medium{color:#ffbf65}.neutral{color:#b9bfd7}
      #empty{padding:25px;text-align:center} [hidden]{display:none!important}
      footer{padding:13px 22px}#count{margin-right:auto}
      #more-filters{display:none}
      #advanced{display:contents}
      @media(max-width:680px){
        dialog{width:98vw;max-width:98vw;height:96dvh;max-height:96dvh;border-radius:16px}
        header,.filters,footer{padding:6px 10px;gap:6px}
        header{padding-bottom:0}h2{font-size:17px}
        #launch{bottom:calc(120px + env(safe-area-inset-bottom,0px));right:12px}
        button,select,input{padding:5px 8px;min-height:36px}
        #search,#deck{width:0;min-width:0;font-size:16px}
        #search{flex:1.55}#deck{flex:1}
        #more-filters{display:block;color:#a6f5e1}
        #more-filters[aria-expanded=true],#more-filters.active{background:#1b444a;border-color:#469f91}
        #more-filters[aria-expanded=false]+#advanced,#guide{display:none}
        #advanced{display:flex;flex-wrap:wrap;gap:6px;grid-column:1/-1;padding-block:3px}
        #modes{display:grid;grid-template-columns:repeat(4,auto)}
        #modes>button{padding-inline:2px;white-space:nowrap;font-size:13px}
        input[type=number]{font-size:16px;width:58px}
        input[type=checkbox]{min-height:0}
        .row{gap:5px}
        .card-actions .track-word{padding:5px 8px;min-height:38px}
        td,th{padding:3px 6px}
        td:first-child,th:first-child{padding-left:10px}
        td:first-child{min-width:150px;max-width:clamp(150px,45vw,220px)}
        td .open-card{font-size:15px;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;
          -webkit-box-orient:vertical;overflow:hidden;padding:0}
        td small{font-size:12px;line-height:1.25;margin-top:0}
        footer{padding-block:5px}
        #count{font-size:12px}
      }
    </style>
    <button id="launch" type="button" aria-haspopup="dialog">
      <svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M3 15v-4M9 15V3m6 12V7"/></svg>
      Card stats
    </button>
    <dialog aria-labelledby="heading">
      <header><h2 id="heading">Card stats</h2><button id="refresh">Refresh</button><button id="close" aria-label="Close">×</button></header>
      <div class="filters">
        <div class="row">
          <input type="search" id="search" placeholder="Search cards" aria-label="Search reviewed cards">
          <select id="deck" aria-label="Deck"><option value="">All decks</option></select>
        </div>
        <div class="row" id="modes">
          <button data-mode="all" aria-pressed="true">All reviewed</button>
          <button data-mode="hard" aria-pressed="false">Hard</button>
          <button data-mode="leech" aria-pressed="false">Leeches</button>
          <button type="button" id="more-filters" aria-controls="advanced" aria-expanded="false">Filters</button>
          <div id="advanced">
          <label>Min fails <input id="fails" type="number" min="0" value="0"></label>
          <label>Min reviews <input id="reviews" type="number" min="1" value="1"></label>
          <label>Max pass % <input id="max" type="number" min="0" max="100" value="100"></label>
          <label><input id="suspended" type="checkbox"> Include suspended</label>
          </div>
        </div>
        <p id="guide"></p><p id="notice" role="status" hidden></p>
      </div>
      <div class="list">
        <table aria-label="Review history by card">
          <thead><tr><th>Card</th><th><button data-sort="pct">Pass rate</button></th>
            <th><button data-sort="no">Fails</button></th><th><button data-sort="yes">Passes</button></th>
            <th><button data-sort="total">Reviews</button></th><th><button data-sort="ratio">Last 10</button></th>
            <th><button data-sort="gap">Interval</button></th><th><button data-sort="last">Last miss</button></th>
          </tr></thead><tbody></tbody>
        </table>
        <p id="empty" role="status"></p>
      </div>
      <footer><span id="count" aria-live="polite"></span><button id="prev">Previous</button><button id="next">Next</button></footer>
    </dialog>`;
  const find = sel => panel.querySelector(sel);
  const dialog = find('dialog');
  const pageSize = 50;
  let mode = 'all', sort = 'no', direction = -1, offset = 0, renderTimer, lastDeck, leechLimit = 8;
  const normalize = s => String(s).normalize('NFKC').toLowerCase();
  const plain = s => String(s || '').replace(/<[^>]{1,250}>/g, ' ').replace(/\s+/gu, ' ').trim();

  function labelCard(item, values) {
    const labels = [...new Set(values.map(plain).filter(Boolean))];
    item.title = labels[0] || item.meta.terms || 'Card #' + item.id;
    item.subtitle = [labels[1], item.meta.name, (labels.length || item.meta.terms) && '#' + item.id, item.meta.suspended && 'Suspended'].filter(Boolean).join(' · ');
    item.search = normalize([item.id, item.meta.name, item.meta.terms, ...labels].join(' '));
  }
  function cardRow(row) {
    const [id, interval, yes, no, last, recent, meta] = row;
    const info = summary(row, [], 0, studyDay());
    const item = {id, meta, yes, no, total:yes + no, pct:100 * yes / (yes + no), last:last ?? -1,
                  gap:interval || 0, ratio:info.rate / recent.length, info};
    if (meta.course) {
      item.title='Card #'+id;
      item.subtitle=meta.name;
      item.search=normalize(id+' '+meta.name);
    } else labelCard(item, meta.fields);
    return item;
  }
  function mergeTitle(item, [id, course, values, lesson, deck]) {
    if (item.id !== id || (deck != null && item.meta.deck !== String(deck))) return;
    if (item.meta.available===false && values) return;
    if (course && values && item.meta.available && item.meta.lesson && !lesson) return;
    item.meta.course = course;
    item.meta.available = !!values;
    if (!values) {
      // A locked result must not retain its earlier SQL-only label.
      item.title='Card #'+item.id;
      item.subtitle=item.meta.name;
      item.search=normalize(item.id+' '+item.meta.name);
      return;
    }
    if (lesson) item.meta.lesson = lesson;
    labelCard(item, [...values, ...item.meta.fields]);
  }
  function enrichTitles(session) {
    if (!session.lang || !session.items.length) return;
    const channel = session.channel = document.createElement('script');
    channel.dataset.lang = session.lang;
    channel.dataset.decks=JSON.stringify([...new Set(session.items.filter(r=>r.meta.course).map(r=>r.meta.deck))]);
    const byId = new Map(session.items.map(item => [item.id, item]));
    channel.addEventListener('mgk-titles', event => {
      if (session !== active) return;
      try {
        for (const row of JSON.parse(event.detail)) {
          const item = byId.get(row[0]);
          if (item) mergeTitle(item,row);
        }
        queueResults();
      } catch { /* Keep the SQL labels. */ }
    });
    try {
      channel.textContent = studyScript(collectionTitles);
      document.head.append(channel);
    } catch { /* Optional integration. */ }
    finally { channel.remove(); }
  }

  // A second modal keeps the existing results and scroll position intact.
  let tracking;
  function openTracking(session,item) {
    if (tracking || visit || active!==session || !dialog.open || session.lang!=='ja' ||
        selectedLanguage()!=='ja' || item.meta.available===false || session.opening) return;
    const container=document.createElement('div');
    container.id='mgk-stats-track';
    panel.append(container);
    const picker=makeWordPicker(container.attachShadow({mode:'open'}));
    const controller=new AbortController();
    const valid=()=>tracking===picker && session===active && dialog.open && picker.dialog.open &&
      location.pathname===session.path && selectedLanguage()==='ja' && item.meta.available!==false;
    tracking=picker;
    picker.dialog.dataset.track='true';
    picker.title.textContent='Track a word';
    picker.status.textContent='Reading this card…';
    picker.dialog.addEventListener('close',()=>{
      controller.abort();
      container.remove();
      if (tracking===picker) tracking=null;
    },{once:true});
    picker.dialog.showModal();
    const data={id:Number(item.id),deck:Number(item.meta.deck),path:session.path,course:item.meta.course,relations:item.meta.relations};
    const request=extra=>wordRequest(collectionWords,{...data,...extra},controller.signal);
    request({}).then(result=>{
      if (!valid()) { picker.dialog.close(); return; }
      if (result.error) { picker.status.textContent=result.error; return; }
      picker.sentence.textContent=result.sentence || item.title;
      picker.sentence.hidden=false;
      picker.showTracking(result.words,valid,word=>request({word,stamp:result.stamp}));
    });
  }

  function numberInput(id, fallback) {
    const field = find(id);
    return Number.isFinite(field.valueAsNumber) ? Math.min(+field.max || Infinity, Math.max(+field.min,field.valueAsNumber)) : fallback;
  }
  function renderResults() {
    clearTimeout(renderTimer);
    const session = active;
    if (!dialog.open || !session?.collection) return;
    find('tbody').inert=false;
    const q = normalize(find('#search').value.trim());
    const deck = find('#deck').value, suspended = find('#suspended').checked;
    const minFails = numberInput('#fails', mode === 'leech' ? leechLimit : 0);
    const minReviews = numberInput('#reviews', 1), maxPct = numberInput('#max', 100);
    find('#more-filters').classList.toggle('active',minFails!==(mode==='leech'?8:0) ||
      minReviews!==1 || maxPct!==100 || suspended);
    find('#guide').textContent = (mode === 'hard' ? 'Under 70% on the last 10 attempts, with at least 5 attempts. ' :
      mode === 'leech' ? 'Leeches have at least ' + minFails + ' lifetime failures. Change Min fails to adjust. ' : '') +
      (session.lang==='ja' ? 'Select Track to choose a word, or the title to open the card.' :
        'Select a title to open the card. Use Back to return here.');
    for (const btn of panel.querySelectorAll('[data-sort]')) {
      const selected = btn.dataset.sort === sort;
      if (!btn.dataset.label) btn.dataset.label = btn.textContent;
      btn.textContent = btn.dataset.label + (selected ? (direction === 1 ? ' ↑' : ' ↓') : '');
      if (selected) btn.parentNode.setAttribute('aria-sort', direction === 1 ? 'ascending' : 'descending');
      else btn.parentNode.removeAttribute('aria-sort');
    }
    const matches = (session.items || []).filter(r => (!deck || deck === r.meta.deck) &&
      (suspended || !r.meta.suspended) && r.no >= minFails && r.total >= minReviews && r.pct <= maxPct &&
      (mode !== 'hard' || r.info.level === 'hard') && (!q || r.search.includes(q)));
    matches.sort((a,b) => direction * (a[sort] - b[sort]) || b.no - a.no || a.pct - b.pct || a.id.localeCompare(b.id));
    if (session.items && offset >= matches.length) offset = Math.max(0, Math.ceil(matches.length/pageSize)-1) * pageSize;
    const fragment = document.createDocumentFragment();
    for (const r of matches.slice(offset,offset + pageSize)) {
      const tr = document.createElement('tr');
      const cell = (text, cls) => {
        const td = tr.insertCell();
        td.textContent = text;
        if (cls) td.className = cls;
        return td;
      };
      const title = cell('');
      const name = document.createElement('button');
      name.type = 'button';
      name.className = 'open-card';
      name.dataset.cardId = r.id;
      name.title = 'Open in Migaku';
      name.addEventListener('click', event => {
        if (event.isTrusted) openCard(session,r);
      });
      name.textContent = r.title;
      const sub = document.createElement('small');
      sub.textContent = sub.title = r.subtitle;
      const actions=document.createElement('div');
      actions.className='card-actions';
      actions.append(name);
      if (session.lang==='ja' && r.meta.available!==false) {
        const track=document.createElement('button');
        track.type='button';
        track.className='track-word';
        track.textContent='Track';
        track.title='Choose a word or kanji from this card';
        track.setAttribute('aria-label','Track a word from '+r.title);
        track.addEventListener('click',e=>{ if (e.isTrusted) openTracking(session,r); });
        actions.append(track);
      }
      title.append(actions,sub);
      cell(Number(r.pct.toFixed(1)) + '%');
      cell(r.no, 'no'); cell(r.yes, 'yes'); cell(r.total);
      const recent = cell(r.info.rate + '/' + r.info.recent.length, r.info.level);
      recent.title = r.info.label + '   ' + [...r.info.recent].map(v => v === '2' ? '✓' : '✕').join(' ');
      cell(r.info.gap); cell(r.info.miss);
      fragment.append(tr);
    }
    find('tbody').replaceChildren(fragment);
    find('#empty').hidden = !!matches.length;
    find('#empty').textContent = session.error ? 'History unavailable (' + session.error + '). Finish syncing and press Refresh.' :
      !session.items ? 'Reading saved reviews…' : 'No reviewed cards match these filters.';
    find('#count').textContent = matches.length ? (offset + 1) + '–' + Math.min(matches.length,offset + pageSize) +
      ' of ' + matches.length.toLocaleString() + ' cards' : '';
    find('#prev').disabled = offset === 0;
    find('#next').disabled = offset + pageSize >= matches.length;
  }
  function queueResults() {
    clearTimeout(renderTimer);
    renderTimer = setTimeout(renderResults, 85);
  }
  function changePage(next) {
    offset = next;
    find('.list').scrollTop = 0;
    renderResults();
  }
  function chooseMode(next) {
    mode = next;
    for (const btn of panel.querySelectorAll('[data-mode]')) btn.setAttribute('aria-pressed', String(mode === btn.dataset.mode));
    find('#fails').min = mode === 'leech' ? '1' : '0';
    find('#fails').value = mode === 'leech' ? leechLimit : 0;
    find('#max').value = 100;
    find('#reviews').value = 1;
    sort = mode === 'hard' ? 'ratio' : 'no';
    direction = mode === 'hard' ? 1 : -1;
    changePage(0);
  }
  // Keep the exact stats session in memory while Migaku shows its native card.
  // Deletion stays in the native viewer. Tracking uses a separate picker.
  let visit = null;
  function notice(message = '') {
    find('#notice').textContent = message;
    find('#notice').hidden = !message;
  }
  function lookupOne(session, item) {
    // The title scan may still be paging through a large deck.
    return new Promise(resolve => {
      const channel = document.createElement('script');
      const timer = setTimeout(resolve,7000);
      channel.dataset.lang = session.lang;
      channel.dataset.cardId = item.id;
      channel.dataset.course = item.meta.course ? 'yes' : 'no';
      channel.dataset.deck = item.meta.deck;
      channel.addEventListener('mgk-titles', e => {
        clearTimeout(timer);
        try {
          const row = JSON.parse(e.detail).find(r => r[0] === item.id);
          if (row && active === session) mergeTitle(item,row);
        } catch { /* Leave existing labels intact. */ } finally { resolve(); }
      },{once:true});
      try {
        channel.textContent = studyScript(collectionTitles);
        document.head.append(channel);
      } catch { clearTimeout(timer); resolve(); }
      finally { channel.remove(); }
    });
  }
  function endVisit() {
    const v = visit;
    visit = null;
    if (!v) return;
    clearTimeout(v.timer);
    v.unsubscribe?.();
  }
  async function returnToStats(error = '') {
    const v = visit;
    if (!v || v.returning) return;
    v.returning = true;
    if (v.via && location.pathname.replace(/\/$/,'') === v.via && location.pathname !== v.session.path) {
      try { await v.router.replace(v.original); } catch { /* Restore controls on the current Collection route. */ }
      if (visit !== v) return;
      v.session.path = lastDeck = location.pathname;
    }
    endVisit();
    if (!v || active !== v.session) return;
    if (v.removed.size) v.session.items = v.session.items.filter(item => !v.removed.has(item.id));
    if (!finder.isConnected) document.body.append(finder);
    if (!dialog.open) {
      find('#search').autofocus = false;
      dialog.showModal();
      find('#search').autofocus = !matchMedia('(max-width:680px)').matches;
    }
    renderResults();
    notice(error);
    find('button[data-card-id="' + v.id + '"]')?.focus({preventScroll:true});
    find('.list').scrollTo(v.left,v.top);
    dialog.scrollTop = v.outer;
  }
  async function openCard(session, item) {
    if (visit || session !== active || session.opening) return;
    const id = Number(item.id), deckId = Number(item.meta.deck);
    if (!Number.isSafeInteger(id) || !Number.isSafeInteger(deckId)) return notice('Card ID unavailable. Refresh after syncing.');
    notice();
    session.opening = true;
    try {
      const props = page.document.getElementById('app')?.__vue_app__?.config?.globalProperties;
      const list = props?.$pinia?._s?.get('list');
      const native = list?.data?.find(c => !c.isLesson && Number(c.id) === id && Number(c.deckId) === deckId);
      if (native?.isLmCard) item.meta.course = true;
      if ((!native && !item.meta.available) || (item.meta.course && !native?.lessonIdForCard && !item.meta.lesson)) {
        notice('Finding the card in Migaku…');
        await lookupOne(session,item);
      }
      if (!dialog.open || session !== active || session.path !== location.pathname) return;
      const course = native?.isLmCard ?? item.meta.course;
      const lesson = Number(native?.lessonIdForCard || item.meta.lesson);
      if (native?.isLocked || (!native && item.meta.available === false))
        return notice('Migaku has not made this card available. Check access and refresh.');
      const viaDeck = course && (!list?.onClickCard || list.isInitialized === false ||
        !Number.isSafeInteger(lesson) || !lesson || (!native && !item.meta.available));
      if ((!course || viaDeck) && !props?.$router?.push) return notice('Wait for Collection to finish loading and try again.');
      notice();
      const v = visit = {session, id:item.id, list, removed:new Set(), entered:false,
        router:props?.$router, original:location.pathname + location.search + location.hash,
        via:viaDeck ? '/collection/course/' + deckId : '',
        left:find('.list').scrollLeft, top:find('.list').scrollTop, outer:dialog.scrollTop};
      // Migaku reports confirmed deletes, including when it advances to a neighbour.
      const watchDelete = store => store?.$onAction?.(({name,args}) => {
        if (name === 'setJustDeleted' && Array.isArray(args[0])) {
          for (const n of args[0]) v.removed.add(String(n));
        }
      },true);
      v.unsubscribe = watchDelete(list);
      dialog.close();
      finder.remove();
      if (viaDeck) {
        // Let Migaku mount its own course list before asking for the card.
        // Keep the finder session in memory throughout the round trip.
        if (location.pathname.replace(/\/$/,'') !== v.via) await v.router.replace(v.via);
        const until = Date.now()+7500;
        while (visit === v && Date.now() < until) {
          const store = props.$pinia?._s?.get('list');
          const row = store?.data?.find(c => !c.isLesson && c.isLmCard &&
            Number(c.id) === id && Number(c.deckId) === deckId);
          if (row?.isLocked) return returnToStats('This card is locked in Migaku.');
          if (store?.isInitialized && store.onClickCard && row?.lessonIdForCard) {
            v.unsubscribe?.();
            v.list = store;
            v.unsubscribe = watchDelete(store);
            store.onClickCard(row,location.pathname);
            break;
          }
          await new Promise(resolve => setTimeout(resolve,100));
        }
      } else if (course) {
        const card = native?.lessonIdForCard ? native : page.JSON.parse(JSON.stringify({
          id, deckId, isLmCard:true, isLesson:false, isLocked:false, lessonIdForCard:lesson
        }));
        list.onClickCard(card,session.path);
      } else {
        const query = new URLSearchParams({originPath:session.path,deckId:item.meta.deck});
        await props.$router.push('/card/' + item.id + '?' + query);
      }
      if (visit === v) {
        checkVisit();
        v.timer = setTimeout(() => {
          if (visit === v && !v.entered) returnToStats('Migaku could not load card #' + v.id + ' in this deck.');
        },viaDeck ? 250 : 4500);
      }
      schedule();
    } catch {
      const message = 'Could not open this card. Refresh the list and retry.';
      if (visit?.session === session) returnToStats(message);
      else if (active === session) notice(message);
    } finally { session.opening = false; }
  }
  function checkVisit() {
    const v = visit;
    if (!v) return false;
    const path = location.pathname;
    const inCard = /^\/card(?:-edit(?:-mobile)?)?\/-?\d+\/?$/.test(path);
    const origin = path.replace(/\/$/,'') === v.session.path.replace(/\/$/,'');
    if (v.returning) return true;
    if (!origin && !inCard && path.replace(/\/$/,'') !== v.via) { reset(); return false; }
    if (inCard || v.list?.isShowOverlay || v.list?.currentCardDetail?.cardId) {
      v.entered = true;
      return true;
    }
    if (v.entered) {
      if (!v.via) v.session.path = lastDeck = path;
      if (selectedLanguage() && selectedLanguage() !== v.session.lang) { reset(); return false; }
      returnToStats();
    }
    return true;
  }
  function closeFinder() {
    tracking?.dialog.close();
    endVisit();
    notice();
    clearTimeout(renderTimer);
    if (active?.collection) {
      if (active.channel) active.channel.dataset.stop = '1';
      active.cancel?.();
      active = null;
    }
    find('tbody').replaceChildren();
  }
  function selectedLanguage() {
    return document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected]')?.getAttribute('data-mgk-lang-selected') || '';
  }
  async function openFinder() {
    closeFinder();
    if (!dialog.open) {
      const narrow=matchMedia('(max-width:680px)').matches;
      find('#search').autofocus=!narrow;
      find('#search').placeholder=narrow?'Search cards':'Search words, readings or card ID';
      dialog.showModal();
    }
    const session = active = {collection:true, lang:selectedLanguage(), path:location.pathname};
    renderResults();
    await load(session);
    if (session !== active || !dialog.open) return;
    if (session.cards) {
      session.items = Array.from(session.cards.values(), cardRow);
      session.cards = null;
      const decks = new Map(session.items.map(r => [r.meta.deck,r.meta.name]));
      const deck = find('#deck'), pathDeck = session.path.split('/')[3] || '';
      const wanted = lastDeck === session.path ? deck.value : pathDeck;
      lastDeck = session.path;
      deck.replaceChildren(new Option('All decks',''));
      for (const [id,name] of [...decks].sort((a,b) => String(a[1]).localeCompare(String(b[1])))) deck.add(new Option(name,id));
      if (decks.has(wanted)) deck.value = wanted;
      enrichTitles(session);
    }
    renderResults();
  }
  const more=find('#more-filters');
  more.onclick=()=>more.setAttribute('aria-expanded',String(more.getAttribute('aria-expanded')!=='true'));
  find('#launch').onclick = find('#refresh').onclick = openFinder;
  find('#close').onclick = () => dialog.close();
  dialog.addEventListener('close', () => { if (!dialog.open && !visit) closeFinder(); });
  dialog.addEventListener('keydown', e => e.stopPropagation());
  find('#prev').onclick = () => changePage(Math.max(0,offset - pageSize));
  find('#next').onclick = () => changePage(offset + pageSize);
  for (const btn of panel.querySelectorAll('[data-mode]')) btn.onclick = () => chooseMode(btn.dataset.mode);
  for (const btn of panel.querySelectorAll('[data-sort]')) btn.onclick = () => {
    const key = btn.dataset.sort;
    direction = sort === key ? -direction : ['pct','ratio'].includes(key) ? 1 : -1;
    sort = key;
    changePage(0);
  };
  find('.filters').addEventListener('input', () => {
    // Prevent taps on the previous results while the new query is pending.
    find('tbody').inert=true;
    if (mode === 'leech') leechLimit = numberInput('#fails', leechLimit);
    offset = 0;
    find('.list').scrollTop = 0;
    queueResults();
  });

  let active, lastKey = '', queued = false, anchor, frame = 0, trackUntil = 0;
  function trackMotion() {
    if (!anchor) return;
    trackUntil = performance.now() + 650;
    if (!frame) frame = requestAnimationFrame(follow);
  }
  window.addEventListener('scroll', trackMotion, {passive:true, capture:true});
  window.addEventListener('resize', trackMotion);
  for (const event of ['transitionrun','animationstart']) {
    document.addEventListener(event, e => { if (anchor && e.target.contains?.(anchor)) trackMotion(); }, true);
  }
  function detach() {
    cancelAnimationFrame(frame);
    frame = 0;
    anchor = null;
    if (host.isConnected || host.parentNode) host.remove();
    dismiss();
    lastKey = '';
  }
  function reset() {
    if (dialog.open) dialog.close();
    if (finder.parentNode) finder.remove();
    closeFinder();
    active?.cancel?.();
    active = null;
    detach();
  }
  // Migaku reuses and transforms wrappers while dealing the next card.
  // Keep the badge outside those wrappers and track the actual card rectangle.
  function isBack(node, store) {
    const side = store?.cardSide;
    const back = side === 0 || side === '0' || String(side).toLowerCase() === 'back';
    const fields = node.querySelector('.StudyCard__fields');
    if (fields?.classList.contains('--front')) return false;
    return back && (!!fields || !!node.querySelector('.CourseStudyCard__fields'));
  }
  function follow() {
    frame = 0;
    if (!anchor?.isConnected || !isBack(anchor, studyStore()) ||
        !/^\/study\/?$/.test(location.pathname)) { detach(); return; }
    const rect = anchor.getBoundingClientRect();
    const narrow = innerWidth <= 620;
    const top = Math.round(rect.top + (narrow ? -10 : 10));
    const right = Math.round(document.documentElement.clientWidth - rect.right + (narrow ? 8 : 12));
    const visible = rect.width > 90 && rect.height > 15 && top >= 0 && top < innerHeight && right >= 0;
    const css = host.style;
    if (css.top !== top + 'px') css.setProperty('top', top + 'px', 'important');
    if (css.right !== right + 'px') css.setProperty('right', right + 'px', 'important');
    const visibility = visible ? 'visible' : 'hidden';
    if (css.visibility !== visibility) css.setProperty('visibility', visibility, 'important');
    if (performance.now() < trackUntil) frame = requestAnimationFrame(follow);
  }
  function place(node) {
    if (anchor !== node || !host.isConnected) {
      detach();
      anchor = node;
      host.style.setProperty('left','auto','important');
      host.style.setProperty('bottom','auto','important');
      host.style.setProperty('margin','0','important');
      host.style.setProperty('transform','none','important');
      document.body.append(host);
      trackUntil = performance.now() + 950;
      follow();
    } else if (!frame) follow();
  }

  function update() {
    queued = false;
    if (checkVisit()) return;
    if (/^\/collection(?:\/(?:deck|course)\/[^/]+)?\/?$/.test(location.pathname)) {
      try {
        const list = page.document.getElementById('app')?.__vue_app__?.config?.globalProperties?.$pinia?._s?.get('list');
        find('#launch').hidden = !!(list?.isShowOverlay || list?.currentCardDetail?.cardId);
      } catch { find('#launch').hidden = false; }
      const lang = selectedLanguage();
      if (active && (!active.collection || active.path !== location.pathname || (lang && active.lang !== lang))) reset();
      if (!finder.isConnected) document.body.append(finder);
      return;
    }
    if (finder.parentNode || active?.collection) reset();
    if (!/^\/study\/?$/.test(location.pathname)) {
      if (active || host.parentNode) reset();
      return;
    }
    const root = document.getElementById('study-content');
    if (!root || root.classList.contains('--lesson')) { detach(); return; }
    let nodes = root.querySelectorAll('.StudyCard');
    if (!nodes.length) nodes = root.querySelectorAll('.StudyCardCourse .CourseStudyCard__card');
    if (!nodes.length) nodes = root.querySelectorAll('.StudyCardCourse');
    const store = studyStore();
    if (nodes.length !== 1 || store?.isAnyModalOpen || store?.isUndoing || store?.isAnswering ||
        store?.isSessionActive === false || store?.currentStudyBlock === 'DONE' || store?.currentLessonCard) {
      detach();
      return;
    }
    const node = nodes[0];
    const back = isBack(node, store);
    if (!back) detach();
    const card = store?.currentCard;
    const id = cardId(card?.id);
    if (!id) {
      if (!back) return;
      place(node);
      if (lastKey !== 'no-id') {
        dismiss();
        draw(null, '?', 'The current card ID is unavailable. Try reloading Migaku, then tap here to retry.');
        lastKey = 'no-id';
      }
      return;
    }
    const history = store.repHistory || [];
    const day = studyDay();
    if (active && (active.store !== store || active.day !== day || history.length < active.start ||
        (active.start && history[active.start - 1] !== active.previous))) reset();
    if (!active) {
      active = {store, day, start:history.length, previous:history[history.length - 1], cards:null, error:null};
      load(active);
    }
    if (!back) return;
    place(node);
    const key = [id, store.studyCardKey, history.length, card.interval, active.error || (active.cards ? 'ok' : 'wait')].join('|');
    if (key === lastKey) return;
    if (lastKey.split('|')[0] !== id) dismiss();
    lastKey = key;
    if (active.error) {
      draw(null, '!', 'History unavailable (' + active.error + '). Finish syncing Migaku and tap to retry.');
    } else if (!active.cards) {
      draw(null, '…', 'Reading saved reviews on this device.');
    } else if (!active.cards.has(id)) {
      draw(null, '?', 'This card is missing from the saved copy. Sync and tap to retry.');
    } else {
      draw(summary(active.cards.get(id), history, active.start, day, card.interval));
    }
  }

  // The study page is a client-side route. Monitor navigation and keyed card swaps.
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  }
  new MutationObserver(() => {
    if (active || host.parentNode || finder.parentNode || /^\/(study|collection)(\/|$)/.test(location.pathname)) schedule();
  }).observe(document.body, {subtree:true, childList:true, attributes:true, attributeFilter:['class']});
  window.addEventListener('pagehide', reset);
  window.addEventListener('pageshow', schedule);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) schedule(); });

  window.addEventListener('resize', () => { dismiss(); schedule(); });
  setInterval(() => {
    if (!document.hidden && (active || finder.parentNode || /^\/(study|collection)(\/|$)/.test(location.pathname))) schedule();
  }, 1500);
  schedule();
})();

/*
                    GNU GENERAL PUBLIC LICENSE
                       Version 3, 29 June 2007

 Copyright (C) 2007 Free Software Foundation, Inc. <https://fsf.org/>
 Everyone is permitted to copy and distribute verbatim copies
 of this license document, but changing it is not allowed.

                            Preamble

  The GNU General Public License is a free, copyleft license for
software and other kinds of works.

  The licenses for most software and other practical works are designed
to take away your freedom to share and change the works.  By contrast,
the GNU General Public License is intended to guarantee your freedom to
share and change all versions of a program--to make sure it remains free
software for all its users.  We, the Free Software Foundation, use the
GNU General Public License for most of our software; it applies also to
any other work released this way by its authors.  You can apply it to
your programs, too.

  When we speak of free software, we are referring to freedom, not
price.  Our General Public Licenses are designed to make sure that you
have the freedom to distribute copies of free software (and charge for
them if you wish), that you receive source code or can get it if you
want it, that you can change the software or use pieces of it in new
free programs, and that you know you can do these things.

  To protect your rights, we need to prevent others from denying you
these rights or asking you to surrender the rights.  Therefore, you have
certain responsibilities if you distribute copies of the software, or if
you modify it: responsibilities to respect the freedom of others.

  For example, if you distribute copies of such a program, whether
gratis or for a fee, you must pass on to the recipients the same
freedoms that you received.  You must make sure that they, too, receive
or can get the source code.  And you must show them these terms so they
know their rights.

  Developers that use the GNU GPL protect your rights with two steps:
(1) assert copyright on the software, and (2) offer you this License
giving you legal permission to copy, distribute and/or modify it.

  For the developers' and authors' protection, the GPL clearly explains
that there is no warranty for this free software.  For both users' and
authors' sake, the GPL requires that modified versions be marked as
changed, so that their problems will not be attributed erroneously to
authors of previous versions.

  Some devices are designed to deny users access to install or run
modified versions of the software inside them, although the manufacturer
can do so.  This is fundamentally incompatible with the aim of
protecting users' freedom to change the software.  The systematic
pattern of such abuse occurs in the area of products for individuals to
use, which is precisely where it is most unacceptable.  Therefore, we
have designed this version of the GPL to prohibit the practice for those
products.  If such problems arise substantially in other domains, we
stand ready to extend this provision to those domains in future versions
of the GPL, as needed to protect the freedom of users.

  Finally, every program is threatened constantly by software patents.
States should not allow patents to restrict development and use of
software on general-purpose computers, but in those that do, we wish to
avoid the special danger that patents applied to a free program could
make it effectively proprietary.  To prevent this, the GPL assures that
patents cannot be used to render the program non-free.

  The precise terms and conditions for copying, distribution and
modification follow.

                       TERMS AND CONDITIONS

  0. Definitions.

  "This License" refers to version 3 of the GNU General Public License.

  "Copyright" also means copyright-like laws that apply to other kinds of
works, such as semiconductor masks.

  "The Program" refers to any copyrightable work licensed under this
License.  Each licensee is addressed as "you".  "Licensees" and
"recipients" may be individuals or organizations.

  To "modify" a work means to copy from or adapt all or part of the work
in a fashion requiring copyright permission, other than the making of an
exact copy.  The resulting work is called a "modified version" of the
earlier work or a work "based on" the earlier work.

  A "covered work" means either the unmodified Program or a work based
on the Program.

  To "propagate" a work means to do anything with it that, without
permission, would make you directly or secondarily liable for
infringement under applicable copyright law, except executing it on a
computer or modifying a private copy.  Propagation includes copying,
distribution (with or without modification), making available to the
public, and in some countries other activities as well.

  To "convey" a work means any kind of propagation that enables other
parties to make or receive copies.  Mere interaction with a user through
a computer network, with no transfer of a copy, is not conveying.

  An interactive user interface displays "Appropriate Legal Notices"
to the extent that it includes a convenient and prominently visible
feature that (1) displays an appropriate copyright notice, and (2)
tells the user that there is no warranty for the work (except to the
extent that warranties are provided), that licensees may convey the
work under this License, and how to view a copy of this License.  If
the interface presents a list of user commands or options, such as a
menu, a prominent item in the list meets this criterion.

  1. Source Code.

  The "source code" for a work means the preferred form of the work
for making modifications to it.  "Object code" means any non-source
form of a work.

  A "Standard Interface" means an interface that either is an official
standard defined by a recognized standards body, or, in the case of
interfaces specified for a particular programming language, one that
is widely used among developers working in that language.

  The "System Libraries" of an executable work include anything, other
than the work as a whole, that (a) is included in the normal form of
packaging a Major Component, but which is not part of that Major
Component, and (b) serves only to enable use of the work with that
Major Component, or to implement a Standard Interface for which an
implementation is available to the public in source code form.  A
"Major Component", in this context, means a major essential component
(kernel, window system, and so on) of the specific operating system
(if any) on which the executable work runs, or a compiler used to
produce the work, or an object code interpreter used to run it.

  The "Corresponding Source" for a work in object code form means all
the source code needed to generate, install, and (for an executable
work) run the object code and to modify the work, including scripts to
control those activities.  However, it does not include the work's
System Libraries, or general-purpose tools or generally available free
programs which are used unmodified in performing those activities but
which are not part of the work.  For example, Corresponding Source
includes interface definition files associated with source files for
the work, and the source code for shared libraries and dynamically
linked subprograms that the work is specifically designed to require,
such as by intimate data communication or control flow between those
subprograms and other parts of the work.

  The Corresponding Source need not include anything that users
can regenerate automatically from other parts of the Corresponding
Source.

  The Corresponding Source for a work in source code form is that
same work.

  2. Basic Permissions.

  All rights granted under this License are granted for the term of
copyright on the Program, and are irrevocable provided the stated
conditions are met.  This License explicitly affirms your unlimited
permission to run the unmodified Program.  The output from running a
covered work is covered by this License only if the output, given its
content, constitutes a covered work.  This License acknowledges your
rights of fair use or other equivalent, as provided by copyright law.

  You may make, run and propagate covered works that you do not
convey, without conditions so long as your license otherwise remains
in force.  You may convey covered works to others for the sole purpose
of having them make modifications exclusively for you, or provide you
with facilities for running those works, provided that you comply with
the terms of this License in conveying all material for which you do
not control copyright.  Those thus making or running the covered works
for you must do so exclusively on your behalf, under your direction
and control, on terms that prohibit them from making any copies of
your copyrighted material outside their relationship with you.

  Conveying under any other circumstances is permitted solely under
the conditions stated below.  Sublicensing is not allowed; section 10
makes it unnecessary.

  3. Protecting Users' Legal Rights From Anti-Circumvention Law.

  No covered work shall be deemed part of an effective technological
measure under any applicable law fulfilling obligations under article
11 of the WIPO copyright treaty adopted on 20 December 1996, or
similar laws prohibiting or restricting circumvention of such
measures.

  When you convey a covered work, you waive any legal power to forbid
circumvention of technological measures to the extent such circumvention
is effected by exercising rights under this License with respect to
the covered work, and you disclaim any intention to limit operation or
modification of the work as a means of enforcing, against the work's
users, your or third parties' legal rights to forbid circumvention of
technological measures.

  4. Conveying Verbatim Copies.

  You may convey verbatim copies of the Program's source code as you
receive it, in any medium, provided that you conspicuously and
appropriately publish on each copy an appropriate copyright notice;
keep intact all notices stating that this License and any
non-permissive terms added in accord with section 7 apply to the code;
keep intact all notices of the absence of any warranty; and give all
recipients a copy of this License along with the Program.

  You may charge any price or no price for each copy that you convey,
and you may offer support or warranty protection for a fee.

  5. Conveying Modified Source Versions.

  You may convey a work based on the Program, or the modifications to
produce it from the Program, in the form of source code under the
terms of section 4, provided that you also meet all of these conditions:

    a) The work must carry prominent notices stating that you modified
    it, and giving a relevant date.

    b) The work must carry prominent notices stating that it is
    released under this License and any conditions added under section
    7.  This requirement modifies the requirement in section 4 to
    "keep intact all notices".

    c) You must license the entire work, as a whole, under this
    License to anyone who comes into possession of a copy.  This
    License will therefore apply, along with any applicable section 7
    additional terms, to the whole of the work, and all its parts,
    regardless of how they are packaged.  This License gives no
    permission to license the work in any other way, but it does not
    invalidate such permission if you have separately received it.

    d) If the work has interactive user interfaces, each must display
    Appropriate Legal Notices; however, if the Program has interactive
    interfaces that do not display Appropriate Legal Notices, your
    work need not make them do so.

  A compilation of a covered work with other separate and independent
works, which are not by their nature extensions of the covered work,
and which are not combined with it such as to form a larger program,
in or on a volume of a storage or distribution medium, is called an
"aggregate" if the compilation and its resulting copyright are not
used to limit the access or legal rights of the compilation's users
beyond what the individual works permit.  Inclusion of a covered work
in an aggregate does not cause this License to apply to the other
parts of the aggregate.

  6. Conveying Non-Source Forms.

  You may convey a covered work in object code form under the terms
of sections 4 and 5, provided that you also convey the
machine-readable Corresponding Source under the terms of this License,
in one of these ways:

    a) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by the
    Corresponding Source fixed on a durable physical medium
    customarily used for software interchange.

    b) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by a
    written offer, valid for at least three years and valid for as
    long as you offer spare parts or customer support for that product
    model, to give anyone who possesses the object code either (1) a
    copy of the Corresponding Source for all the software in the
    product that is covered by this License, on a durable physical
    medium customarily used for software interchange, for a price no
    more than your reasonable cost of physically performing this
    conveying of source, or (2) access to copy the
    Corresponding Source from a network server at no charge.

    c) Convey individual copies of the object code with a copy of the
    written offer to provide the Corresponding Source.  This
    alternative is allowed only occasionally and noncommercially, and
    only if you received the object code with such an offer, in accord
    with subsection 6b.

    d) Convey the object code by offering access from a designated
    place (gratis or for a charge), and offer equivalent access to the
    Corresponding Source in the same way through the same place at no
    further charge.  You need not require recipients to copy the
    Corresponding Source along with the object code.  If the place to
    copy the object code is a network server, the Corresponding Source
    may be on a different server (operated by you or a third party)
    that supports equivalent copying facilities, provided you maintain
    clear directions next to the object code saying where to find the
    Corresponding Source.  Regardless of what server hosts the
    Corresponding Source, you remain obligated to ensure that it is
    available for as long as needed to satisfy these requirements.

    e) Convey the object code using peer-to-peer transmission, provided
    you inform other peers where the object code and Corresponding
    Source of the work are being offered to the general public at no
    charge under subsection 6d.

  A separable portion of the object code, whose source code is excluded
from the Corresponding Source as a System Library, need not be
included in conveying the object code work.

  A "User Product" is either (1) a "consumer product", which means any
tangible personal property which is normally used for personal, family,
or household purposes, or (2) anything designed or sold for incorporation
into a dwelling.  In determining whether a product is a consumer product,
doubtful cases shall be resolved in favor of coverage.  For a particular
product received by a particular user, "normally used" refers to a
typical or common use of that class of product, regardless of the status
of the particular user or of the way in which the particular user
actually uses, or expects or is expected to use, the product.  A product
is a consumer product regardless of whether the product has substantial
commercial, industrial or non-consumer uses, unless such uses represent
the only significant mode of use of the product.

  "Installation Information" for a User Product means any methods,
procedures, authorization keys, or other information required to install
and execute modified versions of a covered work in that User Product from
a modified version of its Corresponding Source.  The information must
suffice to ensure that the continued functioning of the modified object
code is in no case prevented or interfered with solely because
modification has been made.

  If you convey an object code work under this section in, or with, or
specifically for use in, a User Product, and the conveying occurs as
part of a transaction in which the right of possession and use of the
User Product is transferred to the recipient in perpetuity or for a
fixed term (regardless of how the transaction is characterized), the
Corresponding Source conveyed under this section must be accompanied
by the Installation Information.  But this requirement does not apply
if neither you nor any third party retains the ability to install
modified object code on the User Product (for example, the work has
been installed in ROM).

  The requirement to provide Installation Information does not include a
requirement to continue to provide support service, warranty, or updates
for a work that has been modified or installed by the recipient, or for
the User Product in which it has been modified or installed.  Access to a
network may be denied when the modification itself materially and
adversely affects the operation of the network or violates the rules and
protocols for communication across the network.

  Corresponding Source conveyed, and Installation Information provided,
in accord with this section must be in a format that is publicly
documented (and with an implementation available to the public in
source code form), and must require no special password or key for
unpacking, reading or copying.

  7. Additional Terms.

  "Additional permissions" are terms that supplement the terms of this
License by making exceptions from one or more of its conditions.
Additional permissions that are applicable to the entire Program shall
be treated as though they were included in this License, to the extent
that they are valid under applicable law.  If additional permissions
apply only to part of the Program, that part may be used separately
under those permissions, but the entire Program remains governed by
this License without regard to the additional permissions.

  When you convey a copy of a covered work, you may at your option
remove any additional permissions from that copy, or from any part of
it.  (Additional permissions may be written to require their own
removal in certain cases when you modify the work.)  You may place
additional permissions on material, added by you to a covered work,
for which you have or can give appropriate copyright permission.

  Notwithstanding any other provision of this License, for material you
add to a covered work, you may (if authorized by the copyright holders of
that material) supplement the terms of this License with terms:

    a) Disclaiming warranty or limiting liability differently from the
    terms of sections 15 and 16 of this License; or

    b) Requiring preservation of specified reasonable legal notices or
    author attributions in that material or in the Appropriate Legal
    Notices displayed by works containing it; or

    c) Prohibiting misrepresentation of the origin of that material, or
    requiring that modified versions of such material be marked in
    reasonable ways as different from the original version; or

    d) Limiting the use for publicity purposes of names of licensors or
    authors of the material; or

    e) Declining to grant rights under trademark law for use of some
    trade names, trademarks, or service marks; or

    f) Requiring indemnification of licensors and authors of that
    material by anyone who conveys the material (or modified versions of
    it) with contractual assumptions of liability to the recipient, for
    any liability that these contractual assumptions directly impose on
    those licensors and authors.

  All other non-permissive additional terms are considered "further
restrictions" within the meaning of section 10.  If the Program as you
received it, or any part of it, contains a notice stating that it is
governed by this License along with a term that is a further
restriction, you may remove that term.  If a license document contains
a further restriction but permits relicensing or conveying under this
License, you may add to a covered work material governed by the terms
of that license document, provided that the further restriction does
not survive such relicensing or conveying.

  If you add terms to a covered work in accord with this section, you
must place, in the relevant source files, a statement of the
additional terms that apply to those files, or a notice indicating
where to find the applicable terms.

  Additional terms, permissive or non-permissive, may be stated in the
form of a separately written license, or stated as exceptions;
the above requirements apply either way.

  8. Termination.

  You may not propagate or modify a covered work except as expressly
provided under this License.  Any attempt otherwise to propagate or
modify it is void, and will automatically terminate your rights under
this License (including any patent licenses granted under the third
paragraph of section 11).

  However, if you cease all violation of this License, then your
license from a particular copyright holder is reinstated (a)
provisionally, unless and until the copyright holder explicitly and
finally terminates your license, and (b) permanently, if the copyright
holder fails to notify you of the violation by some reasonable means
prior to 60 days after the cessation.

  Moreover, your license from a particular copyright holder is
reinstated permanently if the copyright holder notifies you of the
violation by some reasonable means, this is the first time you have
received notice of violation of this License (for any work) from that
copyright holder, and you cure the violation prior to 30 days after
your receipt of the notice.

  Termination of your rights under this section does not terminate the
licenses of parties who have received copies or rights from you under
this License.  If your rights have been terminated and not permanently
reinstated, you do not qualify to receive new licenses for the same
material under section 10.

  9. Acceptance Not Required for Having Copies.

  You are not required to accept this License in order to receive or
run a copy of the Program.  Ancillary propagation of a covered work
occurring solely as a consequence of using peer-to-peer transmission
to receive a copy likewise does not require acceptance.  However,
nothing other than this License grants you permission to propagate or
modify any covered work.  These actions infringe copyright if you do
not accept this License.  Therefore, by modifying or propagating a
covered work, you indicate your acceptance of this License to do so.

  10. Automatic Licensing of Downstream Recipients.

  Each time you convey a covered work, the recipient automatically
receives a license from the original licensors, to run, modify and
propagate that work, subject to this License.  You are not responsible
for enforcing compliance by third parties with this License.

  An "entity transaction" is a transaction transferring control of an
organization, or substantially all assets of one, or subdividing an
organization, or merging organizations.  If propagation of a covered
work results from an entity transaction, each party to that
transaction who receives a copy of the work also receives whatever
licenses to the work the party's predecessor in interest had or could
give under the previous paragraph, plus a right to possession of the
Corresponding Source of the work from the predecessor in interest, if
the predecessor has it or can get it with reasonable efforts.

  You may not impose any further restrictions on the exercise of the
rights granted or affirmed under this License.  For example, you may
not impose a license fee, royalty, or other charge for exercise of
rights granted under this License, and you may not initiate litigation
(including a cross-claim or counterclaim in a lawsuit) alleging that
any patent claim is infringed by making, using, selling, offering for
sale, or importing the Program or any portion of it.

  11. Patents.

  A "contributor" is a copyright holder who authorizes use under this
License of the Program or a work on which the Program is based.  The
work thus licensed is called the contributor's "contributor version".

  A contributor's "essential patent claims" are all patent claims
owned or controlled by the contributor, whether already acquired or
hereafter acquired, that would be infringed by some manner, permitted
by this License, of making, using, or selling its contributor version,
but do not include claims that would be infringed only as a
consequence of further modification of the contributor version.  For
purposes of this definition, "control" includes the right to grant
patent sublicenses in a manner consistent with the requirements of
this License.

  Each contributor grants you a non-exclusive, worldwide, royalty-free
patent license under the contributor's essential patent claims, to
make, use, sell, offer for sale, import and otherwise run, modify and
propagate the contents of its contributor version.

  In the following three paragraphs, a "patent license" is any express
agreement or commitment, however denominated, not to enforce a patent
(such as an express permission to practice a patent or covenant not to
sue for patent infringement).  To "grant" such a patent license to a
party means to make such an agreement or commitment not to enforce a
patent against the party.

  If you convey a covered work, knowingly relying on a patent license,
and the Corresponding Source of the work is not available for anyone
to copy, free of charge and under the terms of this License, through a
publicly available network server or other readily accessible means,
then you must either (1) cause the Corresponding Source to be so
available, or (2) arrange to deprive yourself of the benefit of the
patent license for this particular work, or (3) arrange, in a manner
consistent with the requirements of this License, to extend the patent
license to downstream recipients.  "Knowingly relying" means you have
actual knowledge that, but for the patent license, your conveying the
covered work in a country, or your recipient's use of the covered work
in a country, would infringe one or more identifiable patents in that
country that you have reason to believe are valid.

  If, pursuant to or in connection with a single transaction or
arrangement, you convey, or propagate by procuring conveyance of, a
covered work, and grant a patent license to some of the parties
receiving the covered work authorizing them to use, propagate, modify
or convey a specific copy of the covered work, then the patent license
you grant is automatically extended to all recipients of the covered
work and works based on it.

  A patent license is "discriminatory" if it does not include within
the scope of its coverage, prohibits the exercise of, or is
conditioned on the non-exercise of one or more of the rights that are
specifically granted under this License.  You may not convey a covered
work if you are a party to an arrangement with a third party that is
in the business of distributing software, under which you make payment
to the third party based on the extent of your activity of conveying
the work, and under which the third party grants, to any of the
parties who would receive the covered work from you, a discriminatory
patent license (a) in connection with copies of the covered work
conveyed by you (or copies made from those copies), or (b) primarily
for and in connection with specific products or compilations that
contain the covered work, unless you entered into that arrangement,
or that patent license was granted, prior to 28 March 2007.

  Nothing in this License shall be construed as excluding or limiting
any implied license or other defenses to infringement that may
otherwise be available to you under applicable patent law.

  12. No Surrender of Others' Freedom.

  If conditions are imposed on you (whether by court order, agreement or
otherwise) that contradict the conditions of this License, they do not
excuse you from the conditions of this License.  If you cannot convey a
covered work so as to satisfy simultaneously your obligations under this
License and any other pertinent obligations, then as a consequence you may
not convey it at all.  For example, if you agree to terms that obligate you
to collect a royalty for further conveying from those to whom you convey
the Program, the only way you could satisfy both those terms and this
License would be to refrain entirely from conveying the Program.

  13. Use with the GNU Affero General Public License.

  Notwithstanding any other provision of this License, you have
permission to link or combine any covered work with a work licensed
under version 3 of the GNU Affero General Public License into a single
combined work, and to convey the resulting work.  The terms of this
License will continue to apply to the part which is the covered work,
but the special requirements of the GNU Affero General Public License,
section 13, concerning interaction through a network will apply to the
combination as such.

  14. Revised Versions of this License.

  The Free Software Foundation may publish revised and/or new versions of
the GNU General Public License from time to time.  Such new versions will
be similar in spirit to the present version, but may differ in detail to
address new problems or concerns.

  Each version is given a distinguishing version number.  If the
Program specifies that a certain numbered version of the GNU General
Public License "or any later version" applies to it, you have the
option of following the terms and conditions either of that numbered
version or of any later version published by the Free Software
Foundation.  If the Program does not specify a version number of the
GNU General Public License, you may choose any version ever published
by the Free Software Foundation.

  If the Program specifies that a proxy can decide which future
versions of the GNU General Public License can be used, that proxy's
public statement of acceptance of a version permanently authorizes you
to choose that version for the Program.

  Later license versions may give you additional or different
permissions.  However, no additional obligations are imposed on any
author or copyright holder as a result of your choosing to follow a
later version.

  15. Disclaimer of Warranty.

  THERE IS NO WARRANTY FOR THE PROGRAM, TO THE EXTENT PERMITTED BY
APPLICABLE LAW.  EXCEPT WHEN OTHERWISE STATED IN WRITING THE COPYRIGHT
HOLDERS AND/OR OTHER PARTIES PROVIDE THE PROGRAM "AS IS" WITHOUT WARRANTY
OF ANY KIND, EITHER EXPRESSED OR IMPLIED, INCLUDING, BUT NOT LIMITED TO,
THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
PURPOSE.  THE ENTIRE RISK AS TO THE QUALITY AND PERFORMANCE OF THE PROGRAM
IS WITH YOU.  SHOULD THE PROGRAM PROVE DEFECTIVE, YOU ASSUME THE COST OF
ALL NECESSARY SERVICING, REPAIR OR CORRECTION.

  16. Limitation of Liability.

  IN NO EVENT UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN WRITING
WILL ANY COPYRIGHT HOLDER, OR ANY OTHER PARTY WHO MODIFIES AND/OR CONVEYS
THE PROGRAM AS PERMITTED ABOVE, BE LIABLE TO YOU FOR DAMAGES, INCLUDING ANY
GENERAL, SPECIAL, INCIDENTAL OR CONSEQUENTIAL DAMAGES ARISING OUT OF THE
USE OR INABILITY TO USE THE PROGRAM (INCLUDING BUT NOT LIMITED TO LOSS OF
DATA OR DATA BEING RENDERED INACCURATE OR LOSSES SUSTAINED BY YOU OR THIRD
PARTIES OR A FAILURE OF THE PROGRAM TO OPERATE WITH ANY OTHER PROGRAMS),
EVEN IF SUCH HOLDER OR OTHER PARTY HAS BEEN ADVISED OF THE POSSIBILITY OF
SUCH DAMAGES.

  17. Interpretation of Sections 15 and 16.

  If the disclaimer of warranty and limitation of liability provided
above cannot be given local legal effect according to their terms,
reviewing courts shall apply local law that most closely approximates
an absolute waiver of all civil liability in connection with the
Program, unless a warranty or assumption of liability accompanies a
copy of the Program in return for a fee.

                     END OF TERMS AND CONDITIONS

            How to Apply These Terms to Your New Programs

  If you develop a new program, and you want it to be of the greatest
possible use to the public, the best way to achieve this is to make it
free software which everyone can redistribute and change under these terms.

  To do so, attach the following notices to the program.  It is safest
to attach them to the start of each source file to most effectively
state the exclusion of warranty; and each file should have at least
the "copyright" line and a pointer to where the full notice is found.

    <one line to give the program's name and a brief idea of what it does.>
    Copyright (C) <year>  <name of author>

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this program.  If not, see <https://www.gnu.org/licenses/>.

Also add information on how to contact you by electronic and paper mail.

  If the program does terminal interaction, make it output a short
notice like this when it starts in an interactive mode:

    <program>  Copyright (C) <year>  <name of author>
    This program comes with ABSOLUTELY NO WARRANTY; for details type `show w'.
    This is free software, and you are welcome to redistribute it
    under certain conditions; type `show c' for details.

The hypothetical commands `show w' and `show c' should show the appropriate
parts of the General Public License.  Of course, your program's commands
might be different; for a GUI interface, you would use an "about box".

  You should also get your employer (if you work as a programmer) or school,
if any, to sign a "copyright disclaimer" for the program, if necessary.
For more information on this, and how to apply and follow the GNU GPL, see
<https://www.gnu.org/licenses/>.

  The GNU General Public License does not permit incorporating your program
into proprietary programs.  If your program is a subroutine library, you
may consider it more useful to permit linking proprietary applications with
the library.  If this is what you want to do, use the GNU Lesser General
Public License instead of this License.  But first, please read
<https://www.gnu.org/licenses/why-not-lgpl.html>.
*/
