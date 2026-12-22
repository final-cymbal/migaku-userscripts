// ==UserScript==
// @name         Migaku Mobile
// @namespace    local.migaku.mobile
// @version      1.1.0
// @description  iPhone appearance controls and Migaku's own swipe-to-answer mode.
// @license      GPL-3.0
// @match        https://study.migaku.com/*
// @noframes
// @run-at       document-start
// @grant        none
// @icon         https://study.migaku.com/favicon.ico
// @homepageURL  https://github.com/final-cymbal/migaku-userscripts
// @updateURL    https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/Migaku-Mobile.user.js
// @downloadURL  https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/Migaku-Mobile.user.js
// ==/UserScript==

(() => {
  'use strict';
  if (location.origin !== 'https://study.migaku.com' || window.top !== window) return;
  if (!/iPhone|iPad|iPod/i.test(navigator.userAgent) &&
      !(navigator.maxTouchPoints > 1 || matchMedia('(pointer: coarse)').matches)) return;
  // The previous default followed iOS, which could blank Study on a dark phone.
  // Start light on upgrade, then remember any explicit choice made here.
  const KEY = 'mgk-mobile:appearance:v2';
  const SWIPE = 'SWIPE_TO_ANSWER';
  const FIRST = 'mgk-mobile:swipe-set:v1';
  const ID = 'mgk-mobile-tools';
  const dark = matchMedia('(prefers-color-scheme: dark)');
  const modes = ['auto','dark','light','native'];
  const read = key => { try {return localStorage.getItem(key);} catch {return null;} };
  function save(key, value) {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
      return true;
    } catch {return false;}
  }
  if (document.getElementById(ID)) return;
  let mode = modes.includes(read(KEY)) ? read(KEY) : 'light';
  const palette = () => mode === 'auto' ? (dark.matches ? 'dark' : 'light') : mode;
  const originalTheme = read('theme');
  const nativeTheme = () => {
    const value = read('theme');
    return value === 'light' || value === 'dark' ? value : dark.matches ? 'dark' : 'light';
  };

  // Give Migaku a stable initial palette during iOS appearance changes. Restore
  // the existing preference once its app shell has read it, even on a timeout.
  let boot = mode !== 'native' && document.readyState === 'loading' &&
    !/^\/collection\/word-cards\/?$/.test(location.pathname) &&
    originalTheme !== 'light' && !document.querySelector('main.MIGAKU-SRS') && save('theme','light');
  function restoreTheme() {
    if (boot && read('theme') === 'light') save('theme',originalTheme);
    boot = false;
  }
  if (boot) {
    setTimeout(restoreTheme,12000);
    window.addEventListener('pagehide',restoreTheme,{once:true});
  }
  function settings() {
    try {
      const pinia = document.getElementById('app')?.__vue_app__?.config?.globalProperties?.$pinia;
      return pinia?._s?.get('settings');
    } catch {return null;}
  }
  // This is the existing local boolean used by Migaku. No simulated touches,
  // card clicks, manual grades, or changes to the grade-on-front preference.
  function setSwipe(value) {
    const store = settings(), oldValue = read(SWIPE);
    if (typeof store?.swipeToAnswer === 'boolean') store.swipeToAnswer = value;
    if (save(SWIPE,String(value))) {
      save(FIRST,'1');
      if (!store && oldValue !== String(value)) {
        window.dispatchEvent(new CustomEvent('vueuse-storage', {detail:{
          key:SWIPE,oldValue,newValue:String(value),storageArea:localStorage
        }}));
      }
    }
  }
  if (read(FIRST) !== '1') setSwipe(true);

  function install() {
    const html = document.documentElement;
    if (!html || document.getElementById(ID)) return;
    const scheme = document.createElement('meta');
    scheme.name = 'color-scheme';
    scheme.id = 'mgk-mobile-color-scheme';
    const css = document.createElement('style');
    css.id = 'mgk-mobile-palette';
    css.textContent = `
      html[data-mgk-mobile="dark"] {
        color-scheme:only dark!important;
        --mm-bg:#0d0826; --mm-card:#202046; --mm-ink:#f7f6ff; --mm-muted:#c9c7e4;
        --mm-raised:#2d2c58; --mm-border:#48466e;
      }
      html[data-mgk-mobile="light"] :is(body,#app,main.MIGAKU-SRS) { color-scheme:only light!important; }
      html[data-mgk-mobile="light"] {
        color-scheme:only light!important;
        --mm-bg:#f3f1fc; --mm-card:#fff; --mm-ink:#161439; --mm-muted:#504e70;
        --mm-raised:#f8f6ff; --mm-border:#d4d1e5;
      }
      html[data-mgk-mobile],html[data-mgk-mobile] body,html[data-mgk-mobile] #app,
      html[data-mgk-mobile] main.MIGAKU-SRS {
        --primary-text:var(--mm-ink)!important;
        --secondary-text:var(--mm-muted)!important;
        --background:var(--mm-bg)!important;
        --background-tinted:var(--mm-bg)!important;
        --background-elevation-1:var(--mm-card)!important;
        --background-elevation-1-secondary:var(--mm-raised)!important;
        --background-elevation-2:var(--mm-raised)!important;
        --divider:var(--mm-border)!important;
        color:var(--mm-ink)!important;
        -webkit-text-fill-color:currentColor!important;
        background-color:var(--mm-bg)!important;
      }
      html[data-mgk-mobile] :is(#study-content .StudyCard,.CourseStudyCard__card) {
        background-color:var(--mm-card)!important; color:var(--mm-ink)!important;
      }
      html[data-mgk-mobile] :is(.StudyCard__fields,.CourseStudyCard__fields){
        color:var(--mm-ink)!important; -webkit-text-fill-color:currentColor!important;
      }
      html[data-mgk-mobile] [data-mm-repair] {opacity:1!important;visibility:visible!important}
      html[data-mgk-mobile] [data-mm-repair="display"] {display:block!important}
    `;
    (document.head || html).append(css);
    const host = document.createElement('div');
    host.id = ID;
    host.style.cssText = 'all:initial!important;display:block!important;position:fixed!important;inset:0!important;z-index:2147483645!important;pointer-events:none!important;visibility:visible!important;opacity:1!important;';
    const ui=host.attachShadow({mode:'open'});
    ui.innerHTML = `
      <style>
        *{box-sizing:border-box;font:inherit;-webkit-tap-highlight-color:transparent}
        #tools{font:15px/1.45 -apple-system,system-ui,sans-serif;color:#f9f8ff;color-scheme:dark;
          -webkit-text-fill-color:currentColor;pointer-events:none}
        [hidden]{display:none!important}
        button{appearance:none;cursor:pointer;touch-action:manipulation;border:0;color:inherit;
          font-weight:600;background:#2c2d53;min-height:44px;border-radius:12px;padding:8px 11px}
        button:focus-visible{outline:2px solid #6be1d1;outline-offset:2px}
        #open{position:fixed;left:env(safe-area-inset-left,0px);bottom:calc(94px + env(safe-area-inset-bottom,0px));
          width:39px;padding:0;pointer-events:auto;background:#202046ee;border:1px solid #69698c;
          border-left:0;border-radius:0 16px 16px 0;box-shadow:0 2px 9px #0a032533;
          display:grid;place-items:center}
        #open::after{content:'';position:absolute;right:5px;bottom:6px;border-radius:50%;
          width:6px;height:6px;background:#ffbc74}
        #open.ready::after{background:#5ce6c0}
        #shade{position:fixed;inset:0;background:#05031b99;pointer-events:auto;display:flex;
          align-items:flex-end;justify-content:center;padding:12px;padding-bottom:max(12px,env(safe-area-inset-bottom))}
        section{background:#171833;border:1px solid #44476d;border-radius:22px;padding:18px;
          width:min(430px,100%);max-height:92dvh;overflow:auto;box-shadow:0 14px 50px #0006}
        header,.options,.line{display:flex;align-items:center;gap:6px}
        header{justify-content:space-between;font-size:19px;font-weight:650}
        #close{width:44px;font-size:22px;border-radius:50%;line-height:1}
        h3{font-size:14px;font-weight:600;margin:15px 0 7px}
        .options{background:#0e1028;border-radius:14px;padding:4px;gap:3px}
        .options button{flex:1;background:transparent;color:#c6c6df;padding:6px 3px;font-size:14px}
        .options [aria-pressed=true]{background:#45467a;color:white}
        p{margin:8px 0 0;color:#c3c6e7;font-size:13px}
        #state{margin:0;color:#75e8cc}#state.wait{color:#ffd39b}
        .line{justify-content:space-between;font-size:14px;font-weight:650;padding:9px 5px 0}
        #rescue{width:100%;margin-top:16px;background:#2b2c52;color:#edeaff}
        @media(max-height:460px){#open{bottom:42%}#shade{align-items:center}}
      </style>
      <div id="tools">
        <button id="open" aria-label="Migaku appearance and swipes" aria-expanded="false">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor"/>
          </svg>
        </button>
        <div id="shade" hidden>
          <section aria-label="Migaku Mobile" role="dialog" aria-modal="true">
            <header>Migaku Mobile <button id="close" aria-label="Close">×</button></header>
            <p id="state" role="status"></p>
            <h3>Appearance</h3>
            <div class="options">
              <button data-mode="auto">Auto</button><button data-mode="dark">Dark</button>
              <button data-mode="light">Light</button><button data-mode="native">Migaku</button>
            </div>
            <p id="themeInfo"></p>
            <h3>Grading</h3>
            <div class="options"><button data-swipe="true">Swipe</button><button data-swipe="false">Buttons</button></div>
            <div class="line" id="directions"><span style="color:#ff95ad">← Fail</span><span style="color:#60e5bc">Pass →</span></div>
            <p id="tip"></p>
            <button id="rescue">Reload in light mode</button>
          </section>
        </div>
      </div>`;
    // A sibling of body stays reachable if the site hides its own content.
    html.append(host);
    const el = s => ui.querySelector(s);
    const open = el('#open'), shade = el('#shade');
    let ready = false;
    function inspect() {
      const main = document.querySelector('#app main.MIGAKU-SRS,main.MIGAKU-SRS');
      if (main) restoreTheme();
      if (mode !== 'native' && main?.childElementCount) {
        for (const n of [document.body,document.getElementById('app'),main]) {
          if (!n || n.hidden || n.hasAttribute('data-mm-repair')) continue;
          const style = getComputedStyle(n);
          if (style.display === 'none') n.dataset.mmRepair='display';
          else if (style.visibility === 'hidden' || Number(style.opacity)===0) n.dataset.mmRepair='show';
        }
      }
      ready = !!main?.childElementCount && !!main.getClientRects().length;
      open.classList.toggle('ready',ready);
      el('#state').classList.toggle('wait',!ready);
      el('#state').textContent=ready?'Migaku page detected':'Mobile tools active · waiting for Migaku';
    }
    function syncAppearance() {
      const choice = palette();
      if (choice === 'native') scheme.remove();
      else {
        scheme.content = choice === 'light' ? 'only light' : 'dark';
        if (document.head && scheme.parentElement !== document.head) document.head.prepend(scheme);
      }
      if (choice === 'native') {
        restoreTheme();
        if (html.hasAttribute('data-mgk-mobile')) {
          html.removeAttribute('data-mgk-mobile');
          html.setAttribute('data-mgk-theme',nativeTheme());
          document.querySelectorAll('[data-mm-repair]').forEach(n => n.removeAttribute('data-mm-repair'));
        }
      } else {
        if (html.dataset.mgkMobile !== choice) html.dataset.mgkMobile = choice;
        if (html.getAttribute('data-mgk-theme') !== choice) html.setAttribute('data-mgk-theme',choice);
      }
      el('#themeInfo').textContent = ({
        auto:'Follows iOS. Use Light if the page ever looks blank.',
        dark:'Keep Migaku dark regardless of the iOS setting.',
        light:'Always light on Migaku. iOS Dark Mode stays on for other sites.',
        native:'Use Migaku’s own colors.'
      })[mode];
      for(const b of ui.querySelectorAll('[data-mode]')) b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
      inspect();
    }
    function report() {
      const store=settings();
      const enabled = typeof store?.swipeToAnswer === 'boolean' ? store.swipeToAnswer : read(SWIPE)==='true';
      for(const b of ui.querySelectorAll('[data-swipe]')) b.setAttribute('aria-pressed',String(b.dataset.swipe===String(enabled)));
      el('#directions').hidden=!enabled;
      el('#tip').textContent=!enabled ? 'Grade with Migaku’s buttons.' :
        store?.gradeOnFront ? 'Your Migaku settings allow grading on the front, too.' :
        'Tap to reveal, then swipe from the middle of the card. Migaku hides the grading buttons in swipe mode.';
    }
    function show(on) {
      shade.hidden=!on; open.hidden=on;
      open.setAttribute('aria-expanded',String(on));
      if(on){ inspect();report();el('#close').focus({preventScroll:true}); }
    }
    open.onclick=()=>show(true);
    el('#close').onclick=()=>show(false);
    shade.onclick=e=>{if(e.target===shade) show(false);};
    for (const b of ui.querySelectorAll('[data-mode]')) b.onclick=()=>{
      mode=b.dataset.mode; save(KEY,mode); syncAppearance();
    };
    for (const b of ui.querySelectorAll('[data-swipe]')) b.onclick=()=>{
      setSwipe(b.dataset.swipe==='true');report();
    };
    el('#rescue').onclick=()=>{
      mode='light'; save(KEY,mode); syncAppearance();
      location.reload();
    };
    for(const type of ['touchstart','touchend','pointerdown','pointerup','click','keydown','keyup']){
      host.addEventListener(type,e=>{if(e.key==='Escape') show(false); e.stopPropagation();});
    }
    new MutationObserver(()=>{
      if(mode!=='native' && html.getAttribute('data-mgk-theme')!==palette()) syncAppearance();
    }).observe(html,{attributes:true,attributeFilter:['data-mgk-theme']});
    dark.addEventListener('change',()=>{ if (mode === 'auto') syncAppearance(); });
    window.addEventListener('pageshow',syncAppearance);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden) syncAppearance();});
    window.addEventListener('load',syncAppearance,{once:true});
    document.addEventListener('DOMContentLoaded',syncAppearance,{once:true});
    syncAppearance();
    [250,1200,3500,8500,15000].forEach(delay=>setTimeout(inspect,delay));
  }
  if (document.documentElement) install();
  else {
    const rootObserver = new MutationObserver(()=>{
      if (document.documentElement) {rootObserver.disconnect();install();}
    });
    rootObserver.observe(document,{childList:true});
  }
})();
