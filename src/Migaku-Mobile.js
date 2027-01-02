// ==UserScript==
// @name         Migaku Mobile
// @namespace    local.migaku.mobile
// @version      2.0.4
// @description  Keep Migaku in its dark palette independently of the phone’s appearance.
// @license      GPL-3.0
// @match        https://study.migaku.com/*
// @noframes
// @run-at       document-start
// @grant        none
// @icon         https://study.migaku.com/favicon.ico
// @homepageURL  https://github.com/final-cymbal/migaku-userscripts
// @updateURL    https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/Migaku-Mobile.meta.js
// @downloadURL  https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/Migaku-Mobile.user.js
// ==/UserScript==

// Migaku Mobile. Copyright (C) 2026 final-cymbal contributors.
// Distributed under the GNU General Public License, version 3, without warranty.
// The full license follows the code. Bundled libraries retain their own notices.
// Source and build instructions: https://github.com/final-cymbal/migaku-userscripts

(() => {
  'use strict';
  if (location.origin !== 'https://study.migaku.com' || window.top !== window) return;
  if (!/iPhone|iPad|iPod/i.test(navigator.userAgent) &&
      !(navigator.maxTouchPoints > 1 || matchMedia('(pointer: coarse)').matches)) return;

  // Keep the OS appearance signal out of the web app's Auto theme handler.
  // Leave pointer, size, reduced motion and every other media query alone.
  const media = window.matchMedia.bind(window);
  const original = media('(prefers-color-scheme: dark)');
  try {
    window.matchMedia = query => {
      const match = /^\s*\(\s*prefers-color-scheme\s*:\s*(dark|light)\s*\)\s*$/i.exec(query);
      return media(match ? (match[1].toLowerCase() === 'dark' ? 'not all' : 'all') : query);
    };
  } catch { /* The CSS and root theme still work in an isolated userscript world. */ }

  // Safari uses a light browser canvas. The actual colours come from
  // Migaku's own dark token set, regardless of the account's theme setting.
  const style = document.createElement('style');
  style.id = 'mgk-mobile-palette';
  style.textContent = `
    html[data-mgk-mobile="dark"],html[data-mgk-mobile="dark"] :is(body,#app,main.MIGAKU-SRS) {
      color-scheme:only light!important; color:var(--primary-text,#f7f6ff)!important;
      background-color:var(--background,#0d0826)!important;
      -webkit-text-fill-color:currentColor!important;
      visibility:visible!important;opacity:1!important;filter:none!important;
      -webkit-filter:none!important;content-visibility:visible!important
    }
    html[data-mgk-mobile="dark"] :is(.StudyCard,.CourseStudyCard__card) {
      background-color:var(--background-elevation-1,#202046)!important;
      color:var(--primary-text,#f7f6ff)!important;
    }
    html[data-mgk-mobile="dark"][data-mgk-display-repair]:not([hidden]),
    html[data-mgk-mobile="dark"] [data-mgk-display-repair]:not([hidden]) { display:block!important }
  `;
  const meta = document.createElement('meta');
  meta.name = 'color-scheme';
  meta.content = 'only light';
  const lock = document.createElement('meta');
  lock.name = 'darkreader-lock';

  function pin() {
    const html = document.documentElement;
    if (!html) return;
    if (html.dataset.mgkTheme !== 'dark') html.dataset.mgkTheme = 'dark';
    if (html.dataset.mgkMobile !== 'dark') html.dataset.mgkMobile = 'dark';
    const head = document.head;
    if (!head) return;
    if (!head.querySelector('meta[name="darkreader-lock"]')) head.prepend(lock);
    if (!head.querySelector('meta[name="color-scheme"]')) head.prepend(meta);
    for (const tag of head.querySelectorAll('meta[name="color-scheme"]')) {
      if (tag.content !== 'only light') tag.content = 'only light';
    }
    if (!style.isConnected) head.append(style);
  }
  function recover() {
    pin();
    const main = document.querySelector('#app main.MIGAKU-SRS');
    if (!main?.childElementCount) return;
    // Let Migaku take back its flex/grid layout after a temporary blank page.
    // Remove old overrides before measuring, then apply repairs in one batch.
    const roots = [document.documentElement,document.body,document.getElementById('app'),main];
    for (const node of roots) node.removeAttribute('data-mgk-display-repair');
    const blank = roots.filter(node => !node.hidden && getComputedStyle(node).display === 'none');
    for (const node of blank) node.setAttribute('data-mgk-display-repair','');
  }
  const boot = new MutationObserver(init);
  function init() {
    pin();
    if (!document.head) return;
    boot.disconnect();
    new MutationObserver(pin).observe(document.documentElement,
      {attributes:true,attributeFilter:['data-mgk-theme','data-mgk-mobile']});
    new MutationObserver(pin).observe(document.head,
      {childList:true,subtree:true,attributes:true,attributeFilter:['content']});
  }
  boot.observe(document,{subtree:true,childList:true});
  init();
  let retry;
  const refresh = () => {
    recover();
    clearTimeout(retry);
    retry = setTimeout(recover,350);
  };
  window.addEventListener('online',refresh);
  window.addEventListener('offline',refresh);
  original.addEventListener?.('change',refresh);
  window.addEventListener('pageshow',refresh);
  window.addEventListener('load',refresh);
  document.addEventListener('visibilitychange',() => { if (!document.hidden) refresh(); });
  for (const delay of [100,1200,4000]) setTimeout(recover,delay);
})();
