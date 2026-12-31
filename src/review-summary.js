// SPDX-License-Identifier: GPL-3.0-only
// This small route handler runs without the dashboard or a second SQL database.
function accuracyPercentages(total, misses) {
  if (!total) return ['—', '—'];
  const right = Math.round(1000 * (total - misses) / total);
  return [right / 10 + '%', (1000 - right) / 10 + '%'];
}

async function liveAccuracy(lang) {
  const url = await studyModule();
  if (!url) return;
  const {default: api} = await import(url);
  const day = await api.Scheduler_today();
  if (!Number.isInteger(day)) return;
  // Migaku counts distinct cards for the union. A successful retry also
  // appears among passes, so adding pass and fail counts would double-count.
  const count = reviewTypes => api.StatisticsMgr_getTotalReviewsByDay({lang, day, reviewTypes});
  const [total, misses] = await Promise.all([count([1, 2]), count([1])]);
  if ([total, misses].every(n => Number.isSafeInteger(n) && n >= 0) && misses <= total)
    return {total, misses};
}

let activeSummary, readSavedAccuracy;
window.addEventListener('online', () => activeSummary?.retry?.());
function syncReviewSummary() {
  const root = /^\/study-summary\/?$/.test(location.pathname)
    && document.querySelector('.StudySummary__knownWord');
  const lang = root && document.querySelector('.MIGAKU-SRS')?.getAttribute('data-mgk-lang-selected');
  if (activeSummary) {
    if (activeSummary.lang === lang && activeSummary.host.parentNode === root) return;
    activeSummary.host.remove();
    activeSummary = null;
  }
  if (!root || !lang) return;
  const host = document.createElement('section');
  host.id = 'mcs-summary-accuracy';
  host.className = '--image-share-hide';
  host.setAttribute('aria-label', 'Review accuracy today');
  host.hidden = true;
  const ui = host.attachShadow({mode:'open'});
  const state = activeSummary = {host, lang};
  root.prepend(host);
  const valid = () => activeSummary?.host === host && host.isConnected &&
    /^\/study-summary\/?$/.test(location.pathname);
  // The loaded app can still have fresher counts offline. Give it a short
  // head start and accept a late response only for the same summary.
  let attempt = 0;
  function show() {
    if (!valid()) return;
    const key = ++attempt;
    let live = false, started = false;
    state.retry = show;
    async function fallback() {
      if (started || live || !valid() || key !== attempt) return;
      started = true;
      try {
        if (!readSavedAccuracy) startDashboard();
        const counts = await readSavedAccuracy(lang);
        if (counts && !live && valid() && key === attempt) render(counts, true);
      } catch { /* No local sync yet. Leave Migaku's own summary visible. */ }
    }
    const timer = setTimeout(fallback, navigator.onLine === false ? 250 : 1500);
    liveAccuracy(lang).catch(() => null).then(counts => {
      clearTimeout(timer);
      if (!valid() || key !== attempt) return;
      if (!counts) return fallback();
      live = true;
      state.retry = null;
      render(counts, false);
    });
  }
  function render(counts, saved) {
    const {total, misses} = counts;
    const [pass, fail] = accuracyPercentages(total, misses);
    ui.innerHTML = `<style>
      :host{display:block;width:min(450px,94vw);margin:8px auto 15px!important;color:#fbfaff;
        font:500 14px/1.3 system-ui,sans-serif;font-variant-numeric:tabular-nums}
      :host([hidden]){display:none}
      @media(max-width:480px){:host{max-width:346px}}
      section{padding:10px 14px 12px;border:1px solid #ffffff21;border-radius:12px;background:#1a204cde}
      header,div{display:flex;align-items:baseline;justify-content:space-between;gap:4px}
      header{font-size:13px;color:#caccea;margin-bottom:5px}
      strong{font-size:16px;font-weight:750}
      b{font-size:19px;color:#54e4c4}
      span:last-child b{color:#ff8bae}
      small{font-size:12px;color:#cdcfea}
      i{display:block;height:6px;border-radius:6px;margin-top:8px;background:#ff8bae;overflow:hidden}
      i::before{content:"";display:block;width:var(--pass);background:#54e4c4;height:100%}
      @media(max-width:365px){section{padding-inline:9px}b{font-size:16px}div{font-size:12px}}
    </style>
    <section><header><strong>Review accuracy</strong><span></span></header>
    <div><span><b></b> correct <small></small></span><span><b></b> incorrect <small></small></span></div>
    <i aria-hidden="true"></i></section>`;
    ui.querySelector('header span').textContent = (saved ? 'Saved today' : 'Today') + ' · ' + total + (total === 1 ? ' card' : ' cards');
    if (total) {
      const [a,b] = ui.querySelectorAll('b'), [yes,no] = ui.querySelectorAll('small');
      a.textContent = pass; b.textContent = fail;
      yes.textContent = '(' + (total - misses) + ')';
      no.textContent = '(' + misses + ')';
      ui.querySelector('i').style.setProperty('--pass', pass);
    } else {
      ui.querySelector('div').textContent = 'No graded reviews yet';
      ui.querySelector('i').remove();
    }
    host.hidden = false;
  }
  show();
}
