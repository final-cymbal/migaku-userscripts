// ==UserScript==
// @name         Migaku Card Badge
// @namespace    local.migaku.card-badge
// @version      1.4.0
// @description  Show review history on card backs and find hard cards and leeches in Collection.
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
      const text = ['targetWord','primary','title','sentence','secondary','pronunciation']
        .filter(key => card.has(key.toLowerCase())).map(key => 'substr(' + field(key) + ',1,500)');
      const sql = `
        SELECT CAST(c.id AS TEXT), CAST(d.id AS TEXT), d.name, d.lang, ${field('suspended', '0')},
               ${field('relatedLessonId',field('lessonId'))}, ${courseDeck}, ${words ? 'w.terms' : "''"}${text.length ? ',' + text.join(',') : ''}
        FROM card c JOIN deck d ON d.id = c.deckId
        ${words ? `LEFT JOIN (
          SELECT cardId, substr(group_concat(dictForm ${word.has('secondary') ? "|| ' ' || COALESCE(secondary,'')" : ''}, ' · '),1,1000) AS terms
          FROM CardWordRelation ${word.has('del') ? 'WHERE del = 0' : ''} GROUP BY cardId
        ) w ON c.id = w.cardId` : ''}
        WHERE c.del = 0 AND d.del = 0 AND ${field('seedDel','0')} = 0
          AND (? = '' OR d.lang = ?)`;
      const result = db.exec(sql, [lang, lang])[0]?.values || [];
      return new Map(result.map(([id, deck, name, language, suspended, lesson, course, terms, ...fields]) =>
        [id, { deck, name, language, suspended:!!suspended, course:!!course || !!Number(lesson), lesson:Number(lesson) || null,
          terms:terms || '', fields:fields.filter(f => typeof f === 'string' && f.trim()) }]));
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

  async function collectionTitles(channel) {
    const send = rows => channel.dispatchEvent(new CustomEvent('mgk-titles', {detail:JSON.stringify(rows)}));
    try {
      const url = await studyModule();
      if (!url || !document.getElementById('app')?.__vue_app__) return;
      const {default: api} = await import(url);
      const lang = channel.dataset.lang;
      const user = document.getElementById('app').__vue_app__.config?.globalProperties?.$pinia?._s?.get('user');
      const one = channel.dataset.cardId;
      if (one && channel.dataset.course === 'yes') {
        // A course row in Search can lack a lesson. Use the same deck summary
        // as Course Details, matching the exact ID even outside the loaded page.
        const deck = Number(channel.dataset.deck);
        try {
          const items = await api.DeckMgr_getCourseItemsSummary({id:deck});
          let lesson, locked;
          for (const row of items || []) {
            if (row.isLesson || row.lesson) {
              lesson = row.lesson?.id ?? row.id;
              locked = row.isLocked || row.lesson?.isLocked;
              continue;
            }
            const c = row.card;
            if (String(c?.id ?? c?.cardId) !== one || (c.deckId != null && Number(c.deckId) !== deck)) continue;
            const related = c.relatedLessonId || c.lessonId || row.lessonIdForCard || lesson;
            if (row.isLocked || c.isLocked || (related === lesson && locked) || c.del || c.seedDel)
              return send([[one,true,null,null,deck]]);
            if (related && (c.isLocked === false || c.isLocked === 0 || c.isSample || user?.isFreeTrial === false)) {
              return send([[one,true,[c.title,c.subtitle].filter(x=>typeof x==='string'),related,deck]]);
            }
          }
        } catch { /* Older builds may only support exact card searches. */ }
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
          if (hit.isLocked || c.isLocked || (course && !allowed)) {
            rows.push([cid,course,null,null,c.deckId]);
            continue;
          }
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
      td .open-card{font-size:16px;font-weight:600;display:block}
      .open-card{color:#c6c2ff;text-align:left;border:0;padding:3px 0;background:none;white-space:normal;overflow-wrap:anywhere;width:100%}
      .open-card:hover:not(:disabled){color:white;background:none;text-decoration:underline}
      #notice{color:#ffcb84}
      small{display:block;margin-top:3px;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
      tbody tr:hover{background:#22244a}
      .yes,.easy{color:#60e1c0}.no,.hard{color:#ff879d}.medium{color:#ffbf65}.neutral{color:#b9bfd7}
      #empty{padding:25px;text-align:center} [hidden]{display:none!important}
      footer{padding:13px 22px}#count{margin-right:auto}
      @media(max-width:680px){
        header,.filters,footer{padding-inline:12px}
        header{padding-top:10px}h2{font-size:18px}
        #launch{bottom:calc(120px + env(safe-area-inset-bottom,0px));right:12px}button,select,input{padding:6px 9px}
        .filters,.row{gap:7px}td,th{padding:8px}td:first-child,th:first-child{padding-left:12px}
        td:first-child{min-width:142px;max-width:160px}td .open-card{font-size:14px}
        input[type=number]{width:59px}footer{padding-block:9px}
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
          <input type="search" id="search" autofocus placeholder="Search words, readings or card ID" aria-label="Search reviewed cards">
          <select id="deck" aria-label="Deck"><option value="">All decks</option></select>
        </div>
        <div class="row" id="modes">
          <button data-mode="all" aria-pressed="true">All reviewed</button>
          <button data-mode="hard" aria-pressed="false">Hard</button>
          <button data-mode="leech" aria-pressed="false">Leeches</button>
          <label>Min fails <input id="fails" type="number" min="0" value="0"></label>
          <label>Min reviews <input id="reviews" type="number" min="1" value="1"></label>
          <label>Max pass % <input id="max" type="number" min="0" max="100" value="100"></label>
          <label><input id="suspended" type="checkbox"> Include suspended</label>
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
    labelCard(item, meta.fields);
    return item;
  }
  function mergeTitle(item, [id, course, values, lesson, deck]) {
    if (item.id !== id || (deck != null && item.meta.deck !== String(deck))) return;
    item.meta.course = course;
    item.meta.available = !!values;
    if (!values) return;
    if (lesson) item.meta.lesson = lesson;
    labelCard(item, [...values, ...item.meta.fields]);
  }
  function enrichTitles(session) {
    if (!session.lang || !session.items.length) return;
    const channel = session.channel = document.createElement('script');
    channel.dataset.lang = session.lang;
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

  function numberInput(id, fallback) {
    const field = find(id);
    return Number.isFinite(field.valueAsNumber) ? Math.min(+field.max || Infinity, Math.max(+field.min,field.valueAsNumber)) : fallback;
  }
  function renderResults() {
    clearTimeout(renderTimer);
    const session = active;
    if (!dialog.open || !session?.collection) return;
    const q = normalize(find('#search').value.trim());
    const deck = find('#deck').value, suspended = find('#suspended').checked;
    const minFails = numberInput('#fails', mode === 'leech' ? leechLimit : 0);
    const minReviews = numberInput('#reviews', 1), maxPct = numberInput('#max', 100);
    find('#guide').textContent = (mode === 'hard' ? 'Under 70% on the last 10 attempts, with at least 5 attempts. ' :
      mode === 'leech' ? 'Leeches have at least ' + minFails + ' lifetime failures. Change Min fails to adjust. ' : '') +
      'Select a title to open the card. Use Back to return here.';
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
      title.append(name,sub);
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
  // Never run word actions or deletion here. Those belong to the native viewer.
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
      find('#search').autofocus = true;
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
    if (!dialog.open) dialog.showModal();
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
  }, 450);
  schedule();
})();
