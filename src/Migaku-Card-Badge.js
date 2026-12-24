// ==UserScript==
// @name         Migaku Card Badge
// @namespace    local.migaku.card-badge
// @version      1.10.0
// @description  See review history, find leeches and prioritize tracked words for mining in Collection.
// @icon         https://study.migaku.com/favicon.ico
// @license      GPL-3.0
// @homepageURL  https://github.com/final-cymbal/migaku-userscripts
// @updateURL    https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/Migaku-Card-Badge.meta.js
// @downloadURL  https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/Migaku-Card-Badge.user.js
// @match        https://study.migaku.com/*
// @noframes
// @run-at       document-idle
// @grant        none
// ==/UserScript==

// Migaku Card Badge. Copyright (C) 2026 final-cymbal contributors.
// Distributed under the GNU General Public License, version 3, without warranty.
// The full license follows the code. Bundled libraries retain their own notices.
// Source and build instructions: https://github.com/final-cymbal/migaku-userscripts

(() => {
  'use strict';
  // The dot describes recent performance. The two numbers count all graded attempts.
  const EASY = 0.85, HARD_BELOW = 0.70, MIN_ATTEMPTS = 5;
  const page = window;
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
  function readSnapshot(session) {
    return new Promise((resolve, reject) => {
      const open = indexedDB.open('srs');
      open.onupgradeneeded = () => open.transaction.abort();
      open.onblocked = open.onerror = () => reject(new Error('sync'));
      open.onsuccess = () => {
        const db = open.result;
        if (session !== active) { db.close(); reject(new Error('cancelled')); return; }
        try {
          const tx = db.transaction('data', 'readonly');
          session.cancel = () => { try { tx.abort(); } catch { /* Already complete. */ } };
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
      const hasTokens = lang === 'ja' && card.has('words');
      // Mined cards can carry dictionary tokens even without a complete
      // CardWordRelation index. Accept only Migaku's framed word triples.
      function mergeTokens(links, raw, head) {
        if (typeof raw!=='string' || raw.length<5 || !raw.startsWith('\x1f') || !raw.endsWith('\x1f')) return links;
        const rows=JSON.parse(links || '[]');
        const seen=new Set(rows.map(([form,reading])=>form+'\x1f'+(reading || '')));
        const label=String(head || '').replace(/<[^>]*>|\[[^\]]*\]/g,'').trim();
        const original=rows.length;
        const hasTarget=rows.some(row=>row[3]);
        for (const token of raw.slice(1,-1).split('\x1f')) {
          const parts=token.split(/[|\u25f4]/);
          if (parts.length!==3) continue;
          const [form,reading,pos]=parts.map(s=>s.trim());
          const key=form+'\x1f'+reading;
          if (!form || seen.has(key)) continue;
          seen.add(key);
          rows.push([form,reading,pos,Number(!hasTarget && label===form)]);
        }
        return rows.length===original ? links : JSON.stringify(rows);
      }
      // Current snapshots already contain both searchable custom-card labels.
      const localTitles = card.has('primaryfield') && card.has('secondaryfield');
      const text = ['targetWord','primaryField','primary','title','sentence','secondaryField','secondary','pronunciation']
        .filter(key => card.has(key.toLowerCase())).map(key => 'substr(' + field(key) + ',1,500)');
      const sql = `
        SELECT CAST(c.id AS TEXT), CAST(d.id AS TEXT), d.name, d.lang, ${field('suspended', '0')},
               ${field('relatedLessonId',field('lessonId'))}, ${courseDeck}, ${field('created','0')}, ${words ? 'w.terms' : "''"},
               ${includeWords ? 'w.relations' : "''"}, ${hasTokens ? field('words') : "''"},
               ${hasTokens ? `COALESCE(NULLIF(${field('targetWord')},''),${field('primaryField')})` : "''"}${text.length ? ',' + text.join(',') : ''}
        FROM card c JOIN deck d ON d.id = c.deckId
        ${words ? `LEFT JOIN (
          SELECT cardId, substr(group_concat(dictForm ${word.has('secondary') ? "|| ' ' || COALESCE(secondary,'')" : ''}, ' · '),1,1000) AS terms
            ${includeWords ? `, json_group_array(json_array(dictForm,${relation('secondary')},
              ${relation('partOfSpeech')},${relation('isTargetWord','0')})) AS relations` : ''}
          FROM CardWordRelation WHERE ${relation('del','0')} = 0 AND COALESCE(${relation('seedDel','0')},0) = 0
            ${includeWords && word.has('language') ? "AND language = 'ja'" : ''}
          GROUP BY cardId
        ) w ON c.id = w.cardId` : ''}
        WHERE c.del = 0 AND d.del = 0 AND ${field('seedDel','0')} = 0
          ${deckColumns.has('seeddel') ? 'AND d.seedDel = 0' : ''}
          AND (? = '' OR d.lang = ?)`;
      const result = db.exec(sql, [lang, lang])[0]?.values || [];
      // A missing table/column means tracking is unavailable, not zero tracked words.
      let tracked;
      if (hasTokens || (includeWords && word.has('istargetword') && word.has('secondary'))) {
        const list = columns('WordList');
        if (['dictform','secondary','language','tracked','del'].every(k=>list.has(k))) {
          tracked = db.exec(`SELECT dictForm,secondary,${list.has('hascard') ? 'MAX(hasCard)' : '0'}
            ${list.has('partofspeech') ? ', CASE WHEN MIN(partOfSpeech)=MAX(partOfSpeech) THEN MIN(partOfSpeech) END' : ''}
            FROM WordList WHERE tracked=1 AND language='ja' AND del=0 GROUP BY dictForm,secondary`)[0]?.values || [];
        }
      }
      const index = new Map(result.map(([id, deck, name, language, suspended, lesson, course, created, terms, relations, tokens, head, ...fields]) =>
        [id, { deck, name, language, created:Number(created)||0, suspended:!!suspended, course:!!course || !!Number(lesson), lesson:Number(lesson) || null,
          terms:terms || '', relations:mergeTokens(relations,tokens,head), fields:fields.filter(f => typeof f === 'string' && f.trim()) }]));
      return {index,tracked,localTitles};
    }

    // Inflate in small chunks. Reading a large Response into an ArrayBuffer can
    // keep multiple full copies alive at once, particularly in mobile WebKit.
    async function unpack(data) {
      if (data[0]===83 && data[1]===81) return data;
      const format = data[0]===31 && data[1]===139 ? 'gzip' : 'deflate';
      let cursor=0;
      const stream = new ReadableStream({
        pull(controller) {
          if (cursor>=data.length) return controller.close();
          const start=cursor;
          cursor+=16384;
          controller.enqueue(data.subarray(start,cursor));
        }
      }).pipeThrough(new DecompressionStream(format));
      const reader=stream.getReader();
      let bytes, used=0;
      const chunks=[];
      for (;;) {
        const {value,done}=await reader.read();
        if (done) break;
        // SQLite header fields are big-endian. A page size of 1 denotes 64 KiB.
        // Old snapshots can have no valid page count. Fall back to collecting chunks.
        if (!used && value.length>=100) {
          const header=new DataView(value.buffer,value.byteOffset,value.byteLength);
          const page=header.getUint16(16);
          const length=(page===1 ? 65536 : page)*header.getUint32(28);
          if (length>=512 && length<=512*1024*1024 && header.getUint32(24)===header.getUint32(92)) {
            bytes=new Uint8Array(length);
          }
        }
        if (bytes && used+value.length>bytes.length) {
          chunks.push(bytes.subarray(0,used));
          bytes=null;
        }
        if (bytes) bytes.set(value,used);
        else chunks.push(value);
        used+=value.length;
      }
      if (bytes) return bytes.subarray(0,used);
      bytes=new Uint8Array(used);
      let offset=0;
      for (const chunk of chunks) { bytes.set(chunk,offset); offset+=chunk.length; }
      return bytes;
    }

    self.onmessage = async ({ data: {bytes: data, wasmBinary, collection, lang} }) => {
      let db, step = 'unpack';
      try {
        const bytes=await unpack(data);
        step = 'sqlite';
        const SQL = await initSqlJs({wasmBinary});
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
          const {index,tracked,localTitles} = collectionIndex(db, lang);
          const reviewed=[], fresh=[];
          for (const row of rows) {
            const id=row[0], meta=index.get(id);
            if (!meta) continue;
            if (row[2] || row[3]) {
              row.push(meta);
              reviewed.push(row);
            } else if (tracked && meta.relations) {
              // No history yet. Keep links for coverage without populating the review table.
              fresh.push({id,meta});
            }
          }
          self.postMessage({rows:reviewed,tracked,fresh,localTitles});
        } else self.postMessage({ rows });
      } catch { self.postMessage({ error: step }); }
      finally { db?.close(); self.close(); }
    };
  }

  async function embeddedSql() {
    const pack = sqlitePackage();
    const binary = atob(pack.data);
    const bytes = new Uint8Array(binary.length);
    for (let i=0; i<binary.length; i++) bytes[i] = binary.charCodeAt(i);
    const decoded = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    const lib = await new Response(decoded).arrayBuffer();
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256',lib));
    if (Array.from(digest, b => b.toString(16).padStart(2, '0')).join('') !==
        pack.digest) throw new Error('library');
    return {lib:lib.slice(0,pack.offset), wasmBinary:lib.slice(pack.offset)};
  }

  async function load(session) {
    let url, timer;
    try {
      const bytes = await readSnapshot(session);
      session.cancel = null;
      if (session !== active) return;
      const {lib,wasmBinary} = await embeddedSql();
      if (session !== active) return;
      const code = new Blob([lib, '\n;(', workerMain.toString(), ')();'], {type: 'text/javascript'});
      url = URL.createObjectURL(code);
      const {rows,tracked,fresh,localTitles} = await new Promise((resolve, reject) => {
        const worker = session.worker = new Worker(url);
        session.cancel = () => reject(new Error('cancelled'));
        timer = setTimeout(() => reject(new Error('timeout')), 45000);
        worker.onerror = () => reject(new Error('worker'));
        worker.onmessage = e => e.data.error ? reject(new Error(e.data.error)) : resolve(e.data);
        worker.postMessage({bytes,wasmBinary,collection:!!session.collection,lang:session.lang}, [bytes.buffer,wasmBinary]);
      });
      if (session !== active) return;
      if (tracked) {
        session.tracked = new Map(tracked.map(pair=>[wordKey(pair[0],pair[1]),pair]));
        session.fresh = fresh;
      }
      if (session.collection) {
        session.localTitles = localTitles;
        session.items = rows.map(cardRow);
      } else session.cards = new Map(rows.map(row => [row[0], row]));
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
      :host([data-detail]) { position:relative !important; margin-left:auto; order:1; z-index:2 !important }
      :host([data-detail]) button { min-height:32px }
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

  // @include tools/tracking.js

  async function removeTrackedWord(channel) {
    const reply=data=>channel.dispatchEvent(new CustomEvent('mpkt-words',{detail:JSON.stringify(data)}));
    try {
      const {word,path}=JSON.parse(channel.dataset.selection);
      const app=document.getElementById('app')?.__vue_app__;
      const valid=()=>!channel.dataset.cancel && app && document.getElementById('app')?.__vue_app__===app &&
        location.pathname===path && /^\/collection(?:\/(?:deck|course)\/[^/]+)?\/?$/.test(path) &&
        !!document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected="ja"]');
      const url=valid() && await studyModule();
      if (!url || !valid()) return reply({error:'Open Japanese Collection and refresh.'});
      const {default:api}=await import(url);
      const result=await trackingWords().untrackSaved(api,word,valid);
      reply(result.flags ? {error:'Still tracked in Migaku. Try again.'} : result);
    } catch { reply({error:'Could not verify tracking. Sync Migaku and refresh.'}); }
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
      const pending = new Set(one ? [one] : JSON.parse(channel.dataset.ids));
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
            if (!pending.has(id)) continue;
            const related=c.relatedLessonId || c.lessonId || row.lessonIdForCard || lesson;
            if (row.isLocked || c.isLocked || c.del || c.seedDel || lockedLessons.has(String(related)) ||
                (user?.isFreeTrial && !c.isSample)) {
              rows.push([id,true,null,null,deck]);
            } else if (c.isLocked===false || c.isLocked===0 || c.isSample || user?.isFreeTrial===false) {
              rows.push([id,true,[c.title,c.subtitle].filter(x=>typeof x==='string'),related,deck]);
            }
          }
          if (rows.length) {
            for (const [id] of rows) pending.delete(id);
            send(rows);
            if (!pending.size) return;
          }
        } catch { /* Search and exact card lookup remain available. */ }
      }
      // Request only unresolved IDs. Never page through the full collection.
      const ids = [...pending].filter(id=>Number.isSafeInteger(Number(id)) && String(Number(id))===id);
      const limit = 128;
      for (let offset=0; offset<ids.length && !channel.dataset.stop; offset+=limit) {
        const batch = new Set(ids.slice(offset,offset+limit));
        const hits = await api.CardMgr_search({query:'', queryField:'', kind:'CARD_IDS',
          cardIds:[...batch].map(Number), deckIds:[], typeIds:[], offset:0, limit, lang});
        if (!Array.isArray(hits) || channel.dataset.stop) return;
        const rows = [];
        for (const hit of hits) {
          const c = hit?.card;
          if (!c || !['CustomCard','CourseCard'].includes(hit.type)) continue;
          const cid = String(c.cardId ?? c.id);
          if (!batch.has(cid)) continue;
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
        if (rows.length || one) send(rows);
        if (offset+limit<ids.length) await new Promise(resolve=>setTimeout(resolve,35));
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
      #word-filter{max-width:185px}
      #word-filter.active,#deck.active{color:#a6f5e1;background:#1b444a;border-color:#469f91}
      #deck-sheet{height:fit-content;min-height:0;max-height:85dvh;width:min(440px,94vw);padding:14px;gap:12px}
      #deck-sheet header{padding:0}
      #deck-list{overflow:auto;overscroll-behavior:contain}
      #deck-list .row{flex-wrap:nowrap;border-bottom:1px solid #34365b;padding:3px 0}
      #deck-list label{flex:1;min-height:44px;font-size:15px;overflow-wrap:anywhere;cursor:pointer}
      #deck-list input{width:18px;height:18px;flex:none}
      #deck-list button{font-size:13px;border:none;background:none;color:#b8bcf7}
      #apply-decks{margin-left:auto;color:#a6f5e1;background:#1b444a}
      .tracking-tag{font-weight:600}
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
      #notice{color:#ffcb84;overflow-wrap:anywhere}
      small{display:block;margin-top:3px;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
      tbody tr:hover{background:#22244a}
      .yes,.easy{color:#60e1c0}.no,.hard{color:#ff879d}.medium{color:#ffbf65}.neutral{color:#b9bfd7}
      #empty{padding:25px;text-align:center} [hidden]{display:none!important}
      footer{padding:13px 22px}#count{margin-right:auto}
      #more-filters{display:none}
      #advanced{display:contents}
      #modes{gap:7px}
      #modes button{padding-inline:9px}
      #modes label{font-size:12px}
      #modes input[type=number]{width:60px}
      #reset-filters{background:none;color:#cccfea}
      .recovered{font-weight:650;color:#60e1c0}
      button[data-mode=recovered][aria-pressed=true],#reinforced[aria-pressed=true]{background:#194248;color:#acffe9;border-color:#469f91}
      .mining-info{position:relative;margin-top:3px;grid-column:1/-1}
      .word-actions{position:absolute;right:0;top:0;display:flex;gap:5px}
      .word-actions button{padding:2px 9px;min-height:32px;font-size:13px;
        border:1px solid #469f9166;color:#90ebd5;background:#1a303f}
      .word-actions b{margin-left:3px}
      #untrack{color:#d5d3ff;border-color:#595783;background:#28294f}
      #untrack[aria-pressed=true]{background:#494679;border-color:#aca7f8}
      #rules summary{display:flex;align-items:center;min-height:32px}
      #rules>div{max-height:21dvh;overflow:auto;overscroll-behavior:contain}
      #rules[open] summary{color:#eeedff}
      #tracked,#copy-words{color:#a6f5e1}
      #notice{padding:4px 20px}
      #mining-tools{padding:4px 22px 6px}
      .word-bar,#groups{display:flex;align-items:center;gap:8px}
      .word-bar button{white-space:nowrap}
      .word-bar b{margin-left:3px}
      #word-search{min-width:0;flex:1}
      #copy-words{display:flex;align-items:center;justify-content:center;gap:7px}
      #groups{margin-top:9px}
      #groups button{flex:1;min-width:0;background:#202242;border-color:#393c64;font-size:13px;font-weight:500;line-height:1.35}
      #groups button:hover,#groups button[aria-pressed=true]{background:#373967;border-color:#a29aff}
      #groups b{font-size:18px;margin-right:8px}
      .missing{color:#c6bbff}.target{color:#ff90a4}.context{color:#ffc081}.watch{color:#bbc3e1}.stable{color:#60e1c0}
      #rules{color:#b4b8dd;font-size:13px}
      #rules summary{list-style:none;cursor:pointer;width:fit-content;padding:6px 0 2px}
      #rules summary::-webkit-details-marker{display:none}
      #rules summary::before{content:'›';font-weight:bold;display:inline-block;margin:0 6px}
      #rules[open] summary::before{transform:rotate(90deg)}
      dialog.mining footer:has(#prev:disabled):has(#next:disabled){display:none}
      #rules p{margin:5px 0}
      #mining-list{font-variant-numeric:tabular-nums}
      .word-grid{display:grid;grid-template-columns:minmax(0,1fr) 19% 19% 20px;
        align-items:center;text-align:center;gap:6px;padding:9px 22px;color:inherit;
        border:0;background:none;width:100%;border-radius:0;font-weight:600}
      .word-head{position:sticky;top:0;background:#24264b;color:#ccceee;font-size:13px;z-index:1}
      .word-grid>:first-child{text-align:left}
      .word{border-bottom:1px solid #303152}
      button.word-grid:hover:not(:disabled),button.word-grid[aria-expanded=true]{background:#24264a}
      .term{font-size:17px;overflow-wrap:anywhere;user-select:text}
      .reading{font-size:13px;font-weight:400;color:#cccfea;margin-left:8px}
      .word small{font-size:12px;font-weight:500;margin:0}
      .metric{font-size:16px}
      .chevron{color:#c2b9ff;font-size:21px}
      [aria-expanded=true]>.chevron{transform:rotate(90deg)}
      .word-action{display:flex;align-items:center;gap:8px;padding:7px 0}
      .word-action p{flex:1}
      .word-action button,#remove-word button{min-height:40px}
      .word-action button,#confirm-remove{color:#ffc0cc;background:#42263e;border-color:#824365}
      #remove-word{width:min(380px,92vw);height:fit-content;max-height:85dvh;padding:18px;gap:12px;overflow-wrap:anywhere}
      #remove-word .row{justify-content:flex-end;gap:12px}
      #remove-word [role=status]{color:#ffb6c4}
      .links{background:#12132e;padding:0 22px}
      .evidence{display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;font-size:14px;
        border:none;border-bottom:1px solid #303152;border-radius:0;color:#d0ccff;background:none;padding:7px;text-align:left}
      .evidence>:first-child{min-width:0;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}
      .evidence>:last-child{flex:none}
      .more{margin:6px 0}
      .word-empty{text-align:center;padding:25px}
      @media(max-width:680px){
        header{flex-wrap:nowrap}
        #mining-tools{padding:6px 9px 4px}
        #copy-words span,#groups span{display:none}
        #groups,.word-bar{gap:4px}
        .word-bar button,#tracked,#refresh{font-size:13px;padding-inline:7px}
        #copy-words{width:36px}
        #word-search{font-size:16px;width:0;padding-inline:6px}
        #groups{margin-top:5px}
        #groups button{padding:4px 0;font-size:12px;line-height:1.22}
        #groups b{display:block;font-size:16px;margin:0}
        #rules,#rules p{font-size:12px}
        #rules summary{padding:4px 0 0}
        .word-grid{padding:5px 10px;gap:3px;grid-template-columns:minmax(0,1fr) 18% 21% 12px}
        .word-head{font-size:12px}
        .term{font-size:16px}
        .reading{font-size:12px;margin-left:5px}
        .links{padding-inline:6px}
        .metric{font-size:15px}
        .word small{font-size:11.5px}
        #notice{padding:4px 10px}
      }
      @media(max-height:500px) and (min-width:520px){
        .list{min-height:108px}
        dialog.mining header{padding:5px 10px 0;gap:5px}
        dialog.mining h2{font-size:16px}
        #mining-tools{display:grid;grid-template-columns:4fr 5fr;gap:5px;padding:4px 10px}
        #groups{margin:0;gap:3px}
        #groups button{padding:3px 1px;font-size:11px}
        #groups b{display:block;font-size:14px;margin:0}
        #rules{grid-column:1/-1}
        #rules summary{padding:0}
        .word-bar{gap:3px}
        .word-bar button{padding:4px;font-size:12px}
        #groups span,#copy-words span{display:none}
        #copy-words{width:32px}
        .word-grid{padding-block:5px}
        dialog.mining footer{padding:4px 10px}
      }
      @media(max-width:375px){
        header{gap:4px}
        h2{font-size:16px}
        #groups button,.word-head{font-size:11px}
        #refresh{font-size:0;width:36px;padding:0}
        #refresh::after{content:"↻";font-size:21px}
      }
      @media(max-width:1100px),(max-height:500px){
        #more-filters{display:block;color:#a6f5e1}
        #more-filters[aria-expanded=true],#more-filters.active{background:#1b444a;border-color:#469f91}
        #more-filters[aria-expanded=false]+#advanced,#guide{display:none}
        #advanced{display:flex;flex-wrap:wrap;gap:6px;grid-column:1/-1;padding-block:3px}
        #modes{display:grid;grid-template-columns:repeat(5,auto);gap:4px}
        #modes [data-mode=all] span{display:none}
        #modes button{padding-inline:3px}
        #modes input[type=number]{width:58px}
        #modes:has(#more-filters[aria-expanded=true])~#guide{display:block;font-size:12px}
      }
      @media(max-width:680px),(max-height:500px){
        dialog{width:98vw;max-width:98vw;height:96dvh;max-height:96dvh;border-radius:16px}
        header,.filters,footer{padding:6px 10px;gap:6px}
        header{padding-bottom:0}h2{font-size:17px}
        #launch{bottom:calc(120px + env(safe-area-inset-bottom,0px));right:12px}
        button,select,input{padding:5px 8px;min-height:36px}
        #search,#deck,#word-filter{width:0;min-width:0;font-size:16px}
        #deck,#word-filter{font-size:clamp(12px,3.55vw,14px);padding-inline:4px;flex:1.04}
        #search{padding-inline:6px;flex:1.1}
        .word-actions button{font-size:12px;padding:2px 6px}
        #rules summary span{display:none}
        #rules summary::after{content:"Help"}
        .mining-info{margin-top:2px}
        #modes>button{white-space:nowrap;font-size:clamp(11px,3.35vw,13px)}
        input[type=number]{font-size:16px;width:58px}
        input[type=checkbox]{min-height:0}
        .row{gap:5px}
        .card-actions .track-word{font-size:12px;padding:5px 6px;min-height:38px}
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
      <header><h2 id="heading">Card stats</h2><button id="tracked" hidden>Tracked</button><button id="refresh" aria-label="Refresh" title="Refresh">Refresh</button><button id="close" aria-label="Close">×</button></header>
      <div class="filters">
        <div class="row">
          <input type="search" id="search" placeholder="Search cards" aria-label="Search reviewed cards">
          <select id="deck" aria-label="Deck" disabled><option value="">All decks</option></select>
          <select id="word-filter" title="Filter by tracked word links" aria-label="Filter by word tracking" hidden>
            <option value="">All</option>
            <option value="suggest">To track</option>
            <option value="any">Tracked</option>
          </select>
        </div>
        <div class="row" id="modes">
          <button data-mode="all" aria-pressed="true" aria-label="All reviewed">All<span> reviewed</span></button>
          <button data-mode="hard" aria-pressed="false">Hard</button>
          <button data-mode="leech" aria-pressed="false">Leeches</button>
          <button data-mode="recovered" aria-pressed="false" title="Leeches with at least 9 of 10 passes, including the last 3">Recovered</button>
          <button type="button" id="more-filters" aria-controls="advanced" aria-expanded="false">Filters</button>
          <div id="advanced">
          <label>Min fails <input id="fails" type="number" min="0" value="0"></label>
          <label>Min reviews <input id="reviews" type="number" min="1" value="1"></label>
          <label>Max pass % <input id="max" type="number" min="0" max="100" value="100"></label>
          <label><input id="suspended" type="checkbox"> Include suspended</label>
          <button type="button" id="reset-filters">Reset</button>
          </div>
        </div>
        <p id="guide"></p>
      </div>
      <div id="mining-tools" hidden>
        <div class="word-bar">
          <button data-group="mine">To mine <b>–</b></button>
          <button data-group="all">All <b>–</b></button>
          <input type="search" id="word-search" placeholder="Find" aria-label="Search this group by word or reading">
          <button id="copy-words" title="Copy every word and reading in these results" aria-label="Copy filtered words and readings" disabled>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 16H3V5a2 2 0 0 1 2-2h11v1"/></svg><span>Copy list</span>
          </button>
        </div>
        <div id="groups">
          <button data-group="missing"><b class="missing">–</b>No card</button>
          <button data-group="target" aria-label="Hard target cards"><b class="target">–</b><span>Hard </span>Target</button>
          <button data-group="context" aria-label="Hard sentence cards"><b class="context">–</b><span>Hard </span>Sentence</button>
          <button data-group="watch"><b class="watch">–</b>Watch</button>
          <button data-group="stable"><b class="stable">–</b>Stable</button>
        </div>
        <div class="mining-info">
          <div class="word-actions"><button id="untrack" data-group="untrack" title="Show suggestions. Expand a word to untrack it.">Untrack? <b>–</b></button>
            <button id="reinforced" data-group="reinforced" title="Additional custom targets in the past 14 days">✓ Reinforced <b>–</b></button></div>
          <details id="rules"><summary><span>How it works</span></summary><div>
          <p>Tap a word, choose Untrack and confirm the reading. Untrack? suggests words across all Japanese decks. Every active target passed at least 9/10 including the last 3, with no hard sentences or recent reinforcement.</p>
          <p>To mine starts with missing cards, then hard targets, then hard sentences. Recent misses raise priority within a group. More active examples lower it. Check the sentence before adding a card, especially if the targets are green.</p>
          <p>Reinforced means you added a custom target in the last 14 days for a word already linked to another active card. It stays out of To mine for 14 days unless the new card turns red. The five group counts still include it.</p>
          <p>Hard means below 70% over the latest 5–10 grades. A hard sentence takes priority over green targets.</p>
          <p>Stable means every active target is green (at least 85%) and there’s no hard sentence. Watch covers the rest, including missing links flagged for sync. Counts include new and suspended cards across all Japanese decks. Suspended cards don’t affect difficulty. A card counts once, as a target first or otherwise a sentence, using Migaku’s saved word links. Tap a row to see its cards.</p>
          </div></details>
        </div>
      </div>
      <p id="notice" role="status" hidden></p>
      <div class="list">
        <div id="mining-list" hidden>
          <div class="word-grid word-head"><span>Word</span><span>Target</span><span>Sentence</span></div>
          <div id="words"></div>
        </div>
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
    </dialog>
    <dialog id="remove-word" aria-labelledby="remove-title" aria-describedby="remove-help">
      <h2 id="remove-title"></h2>
      <p id="remove-help">Your cards and review history will stay in Migaku.</p>
      <p role="status" hidden></p>
      <div class="row"><button id="cancel-remove" autofocus>Cancel</button><button id="confirm-remove">Untrack</button></div>
    </dialog>`;
  const find = sel => panel.querySelector(sel);
  const dialog = find('dialog');
  const pageSize = 50;
  let mode = 'all', sort = 'no', direction = -1, offset = 0, renderTimer, lastDeck, leechLimit = 8;
  // @include src/mining.js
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
    const needed=session.items.filter(r=>r.meta.course || !session.localTitles || !r.meta.fields.length);
    if (!needed.length) return;
    const channel = session.channel = document.createElement('script');
    channel.dataset.lang = session.lang;
    const byId = new Map(needed.map(item => [item.id, item]));
    channel.dataset.ids=JSON.stringify([...byId.keys()]);
    channel.dataset.decks=JSON.stringify([...new Set(needed.filter(r=>r.meta.course).map(r=>r.meta.deck))]);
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
    let changed=false;
    tracking=picker;
    picker.dialog.dataset.track='true';
    picker.title.textContent='Track a word';
    picker.status.textContent='Reading this card…';
    picker.dialog.addEventListener('close',()=>{
      controller.abort();
      container.remove();
      if (tracking===picker) tracking=null;
      if (changed && session===active) renderResults();
    },{once:true});
    picker.dialog.showModal();
    const data={id:Number(item.id),deck:Number(item.meta.deck),path:session.path,course:item.meta.course,relations:item.meta.relations};
    const request=extra=>wordRequest(collectionWords,{...data,...extra},controller.signal);
    request({}).then(result=>{
      if (!valid()) { picker.dialog.close(); return; }
      if (result.error) { picker.status.textContent=result.error; return; }
      picker.sentence.textContent=result.sentence || item.title;
      picker.sentence.hidden=false;
      picker.showTracking(result.words,valid,change=>request({change,stamp:result.stamp}),()=>{
        rememberPicker(session,item,result.words);
        changed=true;
      },!!result.sentence);
    });
  }

  let group = 'mine', wordOffset = 0, checking = false;
  const wordList = find('#words');

  function wordElement(tag,cls,text) {
    const el = document.createElement(tag);
    el.className=cls;
    el.textContent=text;
    return el;
  }

  function addedAgo(word) {
    const days=Math.max(0,Math.floor((Date.now()-word.added)/dayMs));
    return days ? days+'d ago' : 'Today';
  }
  const removal=find('#remove-word');
  const confirmRemove=find('#confirm-remove'), cancelRemove=find('#cancel-remove');
  let saving;
  function cancelRemoval() {
    saving?.abort();
    saving=null;
    confirmRemove.onclick=null;
    removal.close();
  }
  cancelRemove.onclick=cancelRemoval;
  removal.onkeydown=e=>e.stopPropagation();
  removal.oncancel=e=>{e.preventDefault(); if (!saving) cancelRemoval();};
  function confirmUntrack(session,w) {
    const key=wordKey(w.form,w.reading);
    const valid=()=>active===session && checking && dialog.open && session.lang==='ja' &&
      selectedLanguage()==='ja' && location.pathname===session.path && session.tracked.has(key);
    if (!valid() || removal.open) return;
    const [dictForm,secondary,,partOfSpeech]=session.tracked.get(key);
    const label=dictForm+(secondary && secondary!==dictForm ? ' ('+secondary+')' : '');
    const status=removal.querySelector('[role=status]');
    status.hidden=true;
    find('#remove-title').textContent='Untrack '+label+'?';
    confirmRemove.disabled=cancelRemove.disabled=false;
    confirmRemove.textContent='Untrack';
    confirmRemove.onclick=async e=>{
      if (!e.isTrusted || saving || !removal.open || !valid()) return;
      const request=saving=new AbortController();
      confirmRemove.disabled=cancelRemove.disabled=true;
      confirmRemove.textContent='Saving…';
      status.hidden=true;
      const word={dictForm,secondary:secondary ?? '',partOfSpeech:partOfSpeech || ''};
      const result=await wordRequest(removeTrackedWord,{path:session.path,word},request.signal);
      if (request!==saving) return;
      saving=null;
      if (!valid()) return cancelRemoval();
      if (!result?.ok) {
        status.textContent=result?.error || 'Could not verify tracking in Migaku.';
        status.hidden=false;
        confirmRemove.textContent='Retry';
        confirmRemove.disabled=cancelRemove.disabled=false;
        return;
      }
      cancelRemoval();
      const list=find('.list'), top=list.scrollTop;
      recordTracking(session,{...word,tracked:false});
      renderWords();
      list.scrollTop=top;
      notice('Untracked '+label+(result.syncPending ? ' on this device. Sync pending.' : '.'));
    };
    removal.showModal();
  }

  function showLinks(container,word,session) {
    const links = word.links.slice().sort((a,b)=>(b===word.reinforced)-(a===word.reinforced) || b.hard-a.hard || b.target-a.target ||
      (a.item.ratio ?? 2)-(b.item.ratio ?? 2));
    const actions=wordElement('div','word-action','');
    const remove=wordElement('button','','Untrack');
    remove.setAttribute('aria-haspopup','dialog');
    remove.onclick=e=>{if (e.isTrusted) confirmUntrack(session,word);};
    actions.append(wordElement('p','',word.untrack ? 'All active targets ≥9/10, last 3 passed. No hard sentences.' :
      links.length ? 'Linked cards' : 'No linked cards in this snapshot.'),remove);
    container.append(actions);
    if (!links.length) return;
    let n=0;
    const more=wordElement('button','more','Show more cards');
    const append=()=>{
      more.remove();
      for (const {item,target} of links.slice(n,n+12)) {
        const {id,meta,info} = item;
        const btn = wordElement('button','evidence','');
        btn.dataset.cardId=id;
        const label = wordElement('span','',item.title || (!meta.course && plain(meta.fields[0])) || 'Card #'+id);
        const added=word.reinforced?.item===item;
        label.append(wordElement('small',added?'easy':'',(added?'✓ '+addedAgo(word)+' · ':'')+
          (target?'Target':'Sentence')+(meta.suspended?' · Suspended':'')+' · '+meta.name));
        btn.append(label,wordElement('span',meta.suspended?'neutral':info?.level || 'neutral',
          info ? info.rate+'/'+info.recent.length+' passed' : 'New'));
        btn.onclick=e=>{if(e.isTrusted) openCard(session,item);};
        container.append(btn);
      }
      n+=12;
      if (n<links.length) container.append(more);
    };
    more.onclick=append;
    append();
  }

  function wordRow(w,session) {
    const row=wordElement('div','word','');
    const toggle=wordElement('button','word-grid','');
    const text=wordElement('span','term',w.form);
    if (w.reading && w.form!==w.reading) text.append(wordElement('span','reading',w.reading));
    const reason=wordElement('small',buckets[w.priority],w.untrack?'Stable · Untrack?':w.reason);
    if (w.reinforced) reason.prepend(wordElement('span','easy','✓ '+addedAgo(w)+' · '));
    else if (w.misses) reason.append(' · '+w.misses+' missed');
    text.append(reason);
    const metric=(total,hard)=>{
      const count=wordElement('span','metric',String(total));
      if (hard) count.append(wordElement('small','hard',hard+' hard'));
      return count;
    };
    toggle.append(text,metric(w.targets,w.red),metric(w.links.length-w.targets,w.contextRed));
    row.append(toggle);
    const evidence=wordElement('div','links','');
    evidence.hidden=true;
    toggle.title='Show linked cards and Untrack';
    toggle.setAttribute('aria-expanded','false');
    toggle.append(wordElement('span','chevron','›'));
    toggle.onclick=()=>{
      if (evidence.hidden) showLinks(evidence,w,session);
      else evidence.replaceChildren();
      evidence.hidden=!evidence.hidden;
      toggle.setAttribute('aria-expanded',String(!evidence.hidden));
    };
    row.append(evidence);
    return row;
  }

  function renderWords(reset=false) {
    const session=active;
    if (!checking || !session?.mining || !dialog.open) return;
    if (reset) {
      wordOffset=0;
      find('.list').scrollTop=0;
    }
    const {result,totals}=session.mining;
    for (const button of panel.querySelectorAll('[data-group]')) {
      const key=button.dataset.group;
      button.setAttribute('aria-pressed',String(group===key));
      button.querySelector('b').textContent=totals[key].toLocaleString();
    }
    const query=normalize(find('#word-search').value.trim());
    const matches=result.filter(w=>(group==='all' || (group==='mine' ? w.mine :
      group==='reinforced' ? w.reinforced : group==='untrack' ? w.untrack : group===buckets[w.priority])) && (!query || w.search.includes(query)));
    if (group==='reinforced') matches.sort((a,b)=>b.added-a.added);
    wordOffset=Math.min(wordOffset,Math.max(0,Math.ceil(matches.length/pageSize)-1)*pageSize);
    const rows=matches.slice(wordOffset,wordOffset+pageSize).map(w=>wordRow(w,session));
    wordList.replaceChildren(...rows);
    if (!matches.length) wordList.append(wordElement('p','word-empty',!result.length ?
      'No tracked Japanese words in this snapshot. Track a word on a card or refresh after syncing.' :
      query ? 'No matching words in this group.' : group==='reinforced' ? 'No additional custom targets in the last 14 days.' :
      group==='untrack' ? 'No words ready to review for untracking.' :
      group==='mine' ? 'Nothing urgent to mine. Check Watch for words with less history.' : 'No words in this group.'));
    find('#count').textContent = matches.length ? (wordOffset+1)+'–'+(wordOffset+rows.length)+' of '+matches.length.toLocaleString()+' words' : '0 words';
    find('#prev').disabled = wordOffset===0;
    find('#next').disabled = wordOffset+pageSize>=matches.length;
    const copy=find('#copy-words');
    copy.disabled=!matches.length;
    copy.onclick=async()=>{
      try {
        await navigator.clipboard.writeText(matches.map(w=>w.form+(w.reading && w.reading!==w.form ? '\t'+w.reading : '')).join('\n'));
        if (session===active && checking) notice('Copied '+matches.length+' words with readings.');
      } catch {
        if (session===active && checking) notice('Clipboard unavailable. Select a word to copy it manually.');
      }
    };
  }

  async function showWords() {
    const session=active;
    if (!checking || !session?.collection || !dialog.open) return;
    if (!session.mining) {
      find('#copy-words').disabled=true;
      find('#copy-words').onclick=null;
      wordList.replaceChildren(wordElement('p','word-empty',session.error ? 'History unavailable. Refresh after syncing.' :
        !session.items ? 'Reading saved reviews…' : !session.tracked ? 'Word tracking data unavailable. Sync Japanese in Collection and refresh.' :
        'Checking tracked words…'));
      if (!session.tracked) return;
      const task=session.indexing ??= indexWords(session,()=>active===session);
      try {
        const data=await task;
        if (active!==session || session.indexing!==task) return;
        session.mining=data;
      } catch {
        if (active===session) wordList.replaceChildren(wordElement('p','word-empty','Could not read the saved word links. Refresh after syncing.'));
        return;
      }
    }
    renderWords();
  }

  function setView(words) {
    checking=words;
    dialog.classList.toggle('mining',words);
    find('#heading').textContent=words?'Tracked words':'Card stats';
    find('#tracked').textContent=words?'Cards':'Tracked';
    find('#tracked').setAttribute('aria-label',words?'Back to Card stats':'Check tracked words');
    find('#mining-tools').hidden=find('#mining-list').hidden=!words;
    find('.filters').hidden=find('table').hidden=words;
    find('#empty').hidden=true;
    notice();
    find('#count').textContent='';
    find('#prev').disabled=find('#next').disabled=true;
  }
  find('#tracked').onclick=()=>{
    if (!active?.collection || active.lang!=='ja') return;
    if (!checking) active.cardTop=find('.list').scrollTop;
    setView(!checking);
    saveFilters();
    if (checking) {
      find('.list').scrollTop=0;
      showWords();
    } else {
      renderResults();
      find('.list').scrollTop=active.cardTop || 0;
    }
  };
  find('#word-search').oninput=()=>{notice();renderWords(true);};
  for (const btn of panel.querySelectorAll('[data-group]')) btn.onclick=()=>{
    group=btn.dataset.group;
    saveFilters();
    notice();
    renderWords(true);
  };

  function numberInput(id, fallback) {
    const field = find(id);
    return Number.isFinite(field.valueAsNumber) ? Math.min(+field.max || Infinity, Math.max(+field.min,field.valueAsNumber)) : fallback;
  }
  // The multi-deck option stores exclusions, so newly added decks stay visible.
  // Choosing one deck temporarily takes precedence over that selection.
  const deckBox=find('#deck'), wordFilter=find('#word-filter');
  const deckSheet=document.createElement('dialog');
  deckSheet.id='deck-sheet';
  deckSheet.setAttribute('aria-labelledby','deck-heading');
  deckSheet.innerHTML=`<header><h2 id="deck-heading">Include decks</h2><button id="all-decks">Select all</button></header>
    <div id="deck-list"></div><div class="row"><button id="cancel-decks">Cancel</button>
    <button id="apply-decks">Apply</button></div>`;
  const deckList=deckSheet.querySelector('#deck-list');
  let excluded=new Set();
  function setDeckOptions(session,wanted) {
    const decks=session.decks;
    deckBox.replaceChildren(new Option('All decks',''));
    if (decks.size>1 || excluded.size) deckBox.add(new Option('Choose decks…','pick'));
    let shown=0;
    for (const id of decks.keys()) if (!excluded.has(id)) shown++;
    if (excluded.size) deckBox.add(new Option(shown+'/'+decks.size+' decks','some'));
    for (const [id,name] of decks) deckBox.add(new Option(name,id));
    if (decks.has(wanted) || (wanted==='some' && excluded.size)) deckBox.value=wanted;
    session.wanted=deckBox.value;
    deckBox.disabled=false;
  }
  function chooseDecks() {
    const session=active;
    deckBox.value=session.wanted;
    const checks=[];
    const update=()=>{deckSheet.querySelector('#apply-decks').disabled=!checks.some(box=>box.checked);};
    for (const [id,name] of session.decks) {
      const row=wordElement('div','row',''), label=wordElement('label','',name);
      const box=document.createElement('input');
      box.type='checkbox';
      box.value=id;
      box.checked=session.decks.has(session.wanted) ? id===session.wanted :
        session.wanted!=='some' || !excluded.has(id);
      box.onchange=update;
      label.prepend(box);
      const only=wordElement('button','','Only');
      only.setAttribute('aria-label','Only '+name);
      only.onclick=()=>{
        for (const check of checks) check.checked=check===box;
        update();
      };
      checks.push(box);
      row.append(label,only);
      deckList.append(row);
    }
    deckSheet.querySelector('#all-decks').onclick=()=>{
      for (const check of checks) check.checked=true;
      update();
    };
    deckSheet.querySelector('#apply-decks').onclick=()=>{
      if (active!==session) return;
      excluded=new Set(checks.filter(box=>!box.checked).map(box=>box.value));
      setDeckOptions(session,excluded.size?'some':'');
      deckSheet.close();
      saveFilters();
      changePage(0);
    };
    update();
    panel.append(deckSheet);
    deckSheet.showModal();
    deckList.scrollTop=0;
  }
  deckSheet.onclose=()=>{
    deckSheet.remove();
    deckList.replaceChildren();
    deckSheet.querySelector('#apply-decks').onclick=deckSheet.querySelector('#all-decks').onclick=null;
  };
  deckSheet.querySelector('#cancel-decks').onclick=()=>deckSheet.close();
  deckSheet.onkeydown=e=>e.stopPropagation();
  deckBox.oninput=e=>{
    if (deckBox.value==='pick') e.stopPropagation();
    else active.wanted=deckBox.value;
  };
  deckBox.onchange=()=>{
    if (deckBox.value==='pick' && active?.decks) chooseDecks();
  };


  // Remember controls per language in this browser. Never persist search text,
  // card contents, grades or a copy of the word index.
  const prefsKey=lang=>'mgk-card-filters:v1:'+lang;
  const isLeechMode=()=>mode==='leech' || mode==='recovered';
  function savedFilters(lang) {
    try { return JSON.parse(localStorage.getItem(prefsKey(lang))) || {}; }
    catch { return {}; }
  }
  function saveFilters() {
    if (!active?.collection || !active.lang) return;
    const state={mode,sort,direction,leechLimit,group,checking,
      fails:numberInput('#fails',isLeechMode()?leechLimit:0), reviews:numberInput('#reviews',1),
      max:numberInput('#max',100), suspended:find('#suspended').checked};
    // An explicit deck route must not replace the filter for the whole Collection.
    const saved=active.path.split('/')[3] ? savedFilters(active.lang) : null;
    state.deck=saved ? saved.deck : active.wanted;
    state.excluded=saved ? saved.excluded : [...excluded];
    state.wordFilter=wordFilter.value;
    try { localStorage.setItem(prefsKey(active.lang),JSON.stringify(state)); }
    catch { /* Filters still work with browser storage disabled. */ }
  }
  function setMode(next) {
    mode=next;
    // A recovered card is never a To track candidate.
    wordFilter.querySelector('[value="suggest"]').disabled=mode==='recovered';
    if (mode==='recovered' && wordFilter.value==='suggest') wordFilter.value='';
    for (const btn of panel.querySelectorAll('[data-mode]')) btn.setAttribute('aria-pressed',String(mode===btn.dataset.mode));
    find('#fails').min=isLeechMode()?'1':'0';
  }
  function restoreFilters(state) {
    const valid=(key,value)=>Array.from(panel.querySelectorAll('[data-'+key+']')).some(el=>el.dataset[key]===value);
    const count=(n,min,fallback)=>Number.isSafeInteger(n) && n>=min ? n : fallback;
    excluded=new Set(Array.isArray(state.excluded)?state.excluded.filter(x=>typeof x==='string'):[]);
    // Removed filters (including No links) must not leave the list empty.
    wordFilter.value=['suggest','any'].includes(state.wordFilter) ? state.wordFilter : '';
    leechLimit=count(state.leechLimit,1,8);
    setMode(valid('mode',state.mode)?state.mode:'all');
    group=valid('group',state.group)?state.group:'mine';
    sort=valid('sort',state.sort)?state.sort:'no';
    direction=state.direction===1?1:-1;
    find('#fails').value=isLeechMode()?leechLimit:count(state.fails,0,0);
    find('#reviews').value=count(state.reviews,1,1);
    find('#max').value=Math.min(100,count(state.max,0,100));
    find('#suspended').checked=state.suspended===true;
    offset=wordOffset=0;
    more.setAttribute('aria-expanded','false');
  }
  find('#reset-filters').onclick=()=>{
    restoreFilters({});
    find('#search').value=find('#word-search').value='';
    const pathDeck=active.path.split('/')[3] || '';
    if (active.decks) setDeckOptions(active,pathDeck);
    else active.wanted=pathDeck;
    saveFilters();
    changePage(0);
  };

  function renderResults() {
    clearTimeout(renderTimer);
    const session = active;
    if (!dialog.open || !session?.collection || checking) return;
    find('tbody').inert=false;
    const q = normalize(find('#search').value.trim());
    const deck = find('#deck').value, suspended = find('#suspended').checked;
    const filter=session.tracked ? wordFilter.value : '';
    wordFilter.hidden=!session.tracked;
    wordFilter.classList.toggle('active',!!filter);
    deckBox.classList.toggle('active',!!deck);
    const minFails = numberInput('#fails', isLeechMode() ? leechLimit : 0);
    const minReviews = numberInput('#reviews', 1), maxPct = numberInput('#max', 100);
    find('#more-filters').classList.toggle('active',minFails!==(isLeechMode()?8:0) ||
      minReviews!==1 || maxPct!==100 || suspended);
    find('#guide').textContent = (mode === 'hard' ? 'Under 70% on the last 10 attempts, with at least 5 attempts. ' :
      mode === 'recovered' ? 'At least '+minFails+' lifetime misses, 9 or 10 passes out of 10 and all last 3 passed. ' :
      mode === 'leech' ? 'Leeches have at least ' + minFails + ' lifetime failures. Change Min fails to adjust. ' : '') +
      (filter==='suggest' ? (mode==='hard' ? 'Hard cards without a tracked word.' :
        'No tracked word. Up to 10 extra 7/10 cards with 20+ lifetime misses and a miss in the last 5.') :
        filter==='any' ? 'These cards have at least one tracked target or sentence word.' :
        session.lang==='ja' ? 'Select Track to choose a word, or the title to open the card.' :
        'Select a title to open the card. Use Back to return here.');
    for (const btn of panel.querySelectorAll('[data-sort]')) {
      const selected = btn.dataset.sort === sort;
      if (!btn.dataset.label) btn.dataset.label = btn.textContent;
      btn.textContent = btn.dataset.label + (selected ? (direction === 1 ? ' ↑' : ' ↓') : '');
      if (selected) btn.parentNode.setAttribute('aria-sort', direction === 1 ? 'ascending' : 'descending');
      else btn.parentNode.removeAttribute('aria-sort');
    }
    let matches = (session.items || []).filter(r => (deck==='some' ? !excluded.has(r.meta.deck) : !deck || deck===r.meta.deck) &&
      (suspended || !r.meta.suspended) && r.no >= minFails && r.total >= minReviews && r.pct <= maxPct &&
      (mode !== 'hard' || r.info.level === 'hard') && (mode !== 'recovered' || recovered(r.info)) &&
      (!q || r.search.includes(q)) && matchesTracking(r,session.tracked,filter));
    if (filter==='suggest') matches=shortlist(matches);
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
      if (isLeechMode() && recovered(r.info)) {
        const mark=wordElement('span','recovered','✓ '+r.info.rate+'/10 · ');
        mark.title='Recovered · last three passed';
        sub.prepend(mark);
      }
      const words=cardStatus(r,session.tracked);
      if (r.meta.available!==false && words?.hits.size) {
        const labels=[], names=[];
        for (const [key,isTarget] of words.hits) {
          const [term,reading]=session.tracked?.get(key) || JSON.parse(key);
          const kind=r.kanji?.has(key)?'Kanji':isTarget?'Target':'Sentence';
          labels.push(kind+' · '+term+(reading?' '+reading:''));
          names.push(term);
        }
        const role=r.kanji?.size ? (r.kanji.size===names.length?'Kanji':'') :
          words.target && words.sentence ? '' : words.target ? 'Target' : 'Sentence';
        const tag=wordElement('span','tracking-tag easy','✓ '+names.join('、')+' · '+(role?role+' · ':''));
        sub.title=labels.join(' / ')+' · '+r.subtitle;
        sub.prepend(tag);
      } else if (suggestsTrack(r,words) && (filter==='suggest' || r.info.level==='hard')) {
        const hint=words.single?'Track '+words.single+'? · ':'Pick a word · ';
        const tag=wordElement('span','tracking-tag medium',(borderline(r)?'7/10 · ':'')+hint);
        tag.title='No tracked word on this card. Choose what caused the miss.';
        sub.prepend(tag);
      }
      const actions=document.createElement('div');
      actions.className='card-actions';
      actions.append(name);
      if (session.lang==='ja' && r.meta.available!==false) {
        const track=document.createElement('button');
        track.type='button';
        track.className='track-word';
        track.textContent=words?'Track '+words.hits.size:'Track';
        track.title=words?.hits.size ? sub.title : 'Choose a word or kanji from this card';
        track.setAttribute('aria-label','Track a word from '+r.title+(words?' · '+words.hits.size+' tracked':''));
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
    setMode(next);
    find('#fails').value = isLeechMode() ? leechLimit : 0;
    find('#max').value = 100;
    find('#reviews').value = 1;
    sort = mode === 'hard' ? 'ratio' : 'no';
    direction = mode === 'hard' ? 1 : -1;
    saveFilters();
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
    if (v.removed.size) {
      const session=v.session;
      session.items=session.items.filter(item=>!v.removed.has(item.id));
      if (session.fresh) session.fresh=session.fresh.filter(item=>!v.removed.has(item.id));
      session.mining=session.indexing=null;
    }
    if (!finder.isConnected) document.body.append(finder);
    if (!dialog.open) {
      find('#search').autofocus = false;
      dialog.showModal();
      find('#search').autofocus = !matchMedia('(max-width:680px)').matches;
    }
    if (checking && !v.session.mining) await showWords();
    else renderResults();
    if (active!==v.session) return;
    notice(error);
    find((checking ? '.links ' : 'tbody ')+'button[data-card-id="' + v.id + '"]')?.focus({preventScroll:true});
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
    if (removal.open) cancelRemoval();
    tracking?.dialog.close();
    if (deckSheet.open) deckSheet.close();
    deckBox.disabled=true;
    endVisit();
    notice();
    clearTimeout(renderTimer);
    if (active?.collection) {
      if (active.channel) active.channel.dataset.stop = '1';
      active.cancel?.();
      active = null;
    }
    find('#refresh').disabled=false;
    find('tbody').replaceChildren();
    wordList.replaceChildren();
    find('#copy-words').onclick=null;
    if (!dialog.open) find('#word-search').value='';
    find('#copy-words').disabled=true;
    for (const btn of panel.querySelectorAll('[data-group]')) btn.querySelector('b').textContent='–';
  }
  function selectedLanguage() {
    return document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected]')?.getAttribute('data-mgk-lang-selected') || '';
  }
  async function openFinder() {
    if (dialog.open && active?.loading) return;
    const lang=selectedLanguage(), path=location.pathname, pathDeck=path.split('/')[3] || '';
    const prefs=dialog.open ? null : savedFilters(lang);
    const keepWords=lang==='ja' && (prefs ? !pathDeck && prefs.checking===true : checking);
    const wanted=prefs ? pathDeck || prefs.deck : find('#deck').value;
    closeFinder();
    setView(keepWords);
    find('#tracked').hidden=lang!=='ja';
    if (!dialog.open) {
      restoreFilters(prefs);
      if (lastDeck!==path) find('#search').value='';
      find('#rules').open=false;
      find('.list').scrollTop=0;
      const narrow=matchMedia('(max-width:680px),(max-height:500px)').matches;
      find('#search').autofocus=!narrow && !keepWords;
      find('#search').placeholder=narrow?'Search':'Search words, readings or card ID';
      dialog.showModal();
    }
    const session = active = {collection:true,loading:true,lang,path,wanted};
    find('#refresh').disabled=true;
    if (checking) showWords(); else renderResults();
    await load(session);
    if (session !== active || !dialog.open) return;
    session.loading=false;
    find('#refresh').disabled=false;
    if (session.items) {
      const decks=new Map(session.items.map(r=>[r.meta.deck,r.meta.name]));
      session.decks=new Map([...decks].sort((a,b)=>String(a[1]).localeCompare(String(b[1]))));
      lastDeck=session.path;
      setDeckOptions(session,session.wanted);
      enrichTitles(session);
    }
    if (checking) showWords(); else renderResults();
  }
  const more=find('#more-filters');
  more.onclick=()=>more.setAttribute('aria-expanded',String(more.getAttribute('aria-expanded')!=='true'));
  // Keep the overlay's taps out of Collection's page-level handlers.
  for (const event of ['pointerdown','pointerup','click']) finder.addEventListener(event,e=>e.stopPropagation());
  find('#launch').onclick = find('#refresh').onclick = openFinder;
  find('#close').onclick = () => dialog.close();
  dialog.addEventListener('close', () => { if (!dialog.open && !visit) closeFinder(); });
  dialog.addEventListener('keydown', e => e.stopPropagation());
  function pageBy(delta) {
    if (!checking) return changePage(Math.max(0,offset+delta));
    wordOffset=Math.max(0,wordOffset+delta);
    find('.list').scrollTop=0;
    renderWords();
  }
  find('#prev').onclick=()=>pageBy(-pageSize);
  find('#next').onclick=()=>pageBy(pageSize);
  for (const btn of panel.querySelectorAll('[data-mode]')) btn.onclick = () => chooseMode(btn.dataset.mode);
  for (const btn of panel.querySelectorAll('[data-sort]')) btn.onclick = () => {
    const key = btn.dataset.sort;
    direction = sort === key ? -direction : ['pct','ratio'].includes(key) ? 1 : -1;
    sort = key;
    saveFilters();
    changePage(0);
  };
  find('.filters').addEventListener('input', e => {
    // Prevent taps on the previous results while the new query is pending.
    find('tbody').inert=true;
    if (isLeechMode()) leechLimit = numberInput('#fails', leechLimit);
    if (e.target.id!=='search') saveFilters();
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
    host.removeAttribute('data-detail');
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

  // A visit keeps the original results in memory. A direct link needs one
  // read-only snapshot, shared across card flips and subsequent details.
  function showDetail(view) {
    const id=String(view.id);
    if (!active) {
      active={detail:true,day:studyDay()};
      load(active);
    }
    const key='detail|'+id+'|'+view.deck+'|'+(active.error || (active.collection || active.cards ? 'ok' : 'wait'));
    if (key===lastKey && host.isConnected && host.parentNode===view.fields.previousElementSibling) return;
    let item;
    if (active.collection) {
      item=active.items.find(r=>r.id===id && r.meta.deck===String(view.deck)) ||
        active.fresh?.find(r=>r.id===id && r.meta.deck===String(view.deck));
      if (!item || item.meta.available===false) { detach(); return; }
    }
    const bar=detailBar(view.fields);
    if (host.parentNode!==bar) {
      detach();
      host.style.cssText='';
      host.setAttribute('data-detail','');
      bar.append(host);
    }
    lastKey=key;
    dismiss();
    if (item) draw(item.info || summary([id,0,0,0,null,''],[],0,studyDay()));
    else if (active.error) draw(null,'!','History unavailable. Sync and tap to retry.');
    else if (!active.cards) draw(null,'…','Reading saved reviews on this device.');
    else if (active.cards.has(id)) draw(summary(active.cards.get(id),[],0,active.day));
    else draw(null,'?','Card missing from the saved copy. Sync and tap to retry.');
  }

  // Refresh only the matching row after a live check or a confirmed save
  // from PopupExtended. This notification never writes to Migaku.
  document.addEventListener('mgk-detail-tracking',event=>{
    if (!visit || visit.session!==active) return;
    const view=detailCard();
    if (!view) return;
    try {
      const {id,deck,words}=JSON.parse(event.detail);
      if (view.id!==id || view.deck!==deck || !Array.isArray(words)) return;
      const item=active.items.find(r=>r.id===String(id) && r.meta.deck===String(deck));
      if (item) rememberPicker(active,item,words);
    } catch { /* Optional integration. */ }
  });

  function update() {
    queued = false;
    const visiting=checkVisit();
    const detail=detailCard();
    if (detail) {
      if (!visiting && active && !active.detail) reset();
      if (finder.parentNode && !visiting) finder.remove();
      showDetail(detail);
      return;
    }
    if (host.hasAttribute('data-detail')) detach();
    if (active?.detail) reset();
    if (visiting) return;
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
    if (active || host.parentNode || finder.parentNode || /^\/(study|collection|card)(\/|$)/.test(location.pathname)) schedule();
  }).observe(document.body, {subtree:true, childList:true, attributes:true, attributeFilter:['class']});
  window.addEventListener('pagehide', reset);
  window.addEventListener('pageshow', schedule);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) schedule(); });

  window.addEventListener('resize', () => { dismiss(); schedule(); });
  setInterval(() => {
    if (!document.hidden && (active || finder.parentNode || /^\/(study|collection|card)(\/|$)/.test(location.pathname))) schedule();
  }, 1500);
  schedule();
})();
