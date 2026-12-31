// SPDX-License-Identifier: GPL-3.0-only
// Serialized into the current Study page. Remember only its own hashed asset
// URL so long sessions survive Safari dropping old resource timing entries.
async function studyModule() {
  if (location.origin !== 'https://study.migaku.com') return;
  const valid = /^https:\/\/study\.migaku\.com\/assets\/ApiWeb-[\w-]+\.js$/;
  const main = Array.from(document.scripts, s => s.src).find(x =>
    /^https:\/\/study\.migaku\.com\/assets\/index-[\w-]+\.js$/.test(x));
  const saved = document.__mgkStudyAsset;
  if (main && saved?.main === main && typeof saved.url === 'string' && valid.test(saved.url)) return saved.url;
  const remember = url => {
    if (main) document.__mgkStudyAsset = {main, url};
    return url;
  };
  const links = Array.from(document.querySelectorAll('link[rel="modulepreload"]'), el => el.href);
  const url = [...(performance.getEntriesByType?.('resource') || []).map(e => e.name), ...links]
    .reverse().find(x => valid.test(x));
  if (url) return remember(url);
  if (!main) return;

  // Last resort for an already open tab. Bound both headers and stream reads.
  const offline = navigator.onLine === false;
  if (saved?.main === main && saved.offline === offline && saved.retry > Date.now()) return;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1800);
  try {
    const response = await fetch(main,{cache:offline ? 'only-if-cached' : 'force-cache',
      mode:'same-origin',redirect:'error',signal:controller.signal});
    if (!response.ok || !response.body) return;
    const reader = response.body.getReader(), decoder = new TextDecoder();
    let prefix = '';
    while (prefix.length < 16384) {
      const {value,done} = await reader.read();
      if (done) break;
      prefix += decoder.decode(value.subarray(0,16384),{stream:true});
      const asset = prefix.match(/['"](?:\.\/|\/?assets\/)(ApiWeb-[\w-]+\.js)['"]/);
      if (asset) return remember(new URL(asset[1],main).href);
    }
  } catch { /* Continue with locally available data. */ }
  finally {
    clearTimeout(timer);
    controller.abort();
    if (!document.__mgkStudyAsset?.url || document.__mgkStudyAsset.main !== main)
      document.__mgkStudyAsset = {main, offline, retry:Date.now()+15000};
  }
}
