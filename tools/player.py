from pathlib import Path
src=Path('MigakuPopupExtended.user.js').read_text()
def part(start,end): return src[src.index(start):src.index(end,src.index(start)+len(start))]
s="""// Migaku local player · popup shortcuts. Run as a DevTools Snippet in the player.
// Adapted from MigakuPopupExtended by sguadalupe, GPL-3.0.
// On clicking 漢, fetch individual kanji from KanjiAPI. No account or extension APIs.
(() => {
  'use strict';
  if (location.protocol !== 'chrome-extension:' || location.hostname !== 'dmeppfcidcpcocleneopiblmpnbokhep' ||
      location.pathname !== '/pages/player/index.html') return;
  if (document.documentElement.hasAttribute('data-mpkt-player')) return;
  document.documentElement.setAttribute('data-mpkt-player','1');
  const VIEW_PATH = /^\\/collection\\/word-cards\\/?$/;
""" + part('  const POPUP_SELECTOR','  // Kanji Academy is read') + part('  function lookupParams','  function owner()') + part('  function normalizeApiResponse','  function requestKanji')
s+="""
  async function fetchKanjiRows(chars) {
    return Promise.all(chars.map(async character => {
      if (memoryCache.has(character)) return memoryCache.get(character);
      try {
        const response = await fetch('https://kanjiapi.dev/v1/kanji/' + encodeURIComponent(character), {
          credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(6000)
        });
        if (response.ok) {
          const data = await response.json();
          if (data.kanji === character) {
            const info = normalizeApiResponse(character,data);
            memoryCache.set(character,info);
            return info;
          }
        }
      } catch { /* Jisho and the Study link remain available. */ }
      return {character,unavailable:true};
    }));
  }
"""
s+=part('  function cleanText','    if (!rows.some(r => r.academy)')+'  }\n'
s+=part('  function createReadingLine','  function noteBlock')
s+=part('  async function showKanjiTab','    if (IS_STUDY && !nextCheck)')+'    const params = popupParams(entry,word);\n'
s+=part('    const rows = await fetchKanjiRows(characters);','    if (lookup) {')
s+=part('      const link = createElement(\'a\',\'MPKT__notesLink\'', '    }\n  }\n  function createKanjiTab').replace('      ','    ').replace('My notes in Migaku','Academy & my notes in Migaku')+'  }\n'
s+=part('  function createKanjiTab','    registerWordOwner();')+part('    observeRoot(document);','  if (maybeWordViewer())')+'  start();\n})();\n'
s=s.replace("  const pendingRequests = new Map();\n","")
s=s.replace(part('    .MPKT__edit {','    .${INJECTED_TAB_CLASS}['),'').replace(part('    .MPKT__note {','    .MPKT__notesLink'),'')
assert not any(x in s for x in ['GM_','CardMgr','IS_STUDY','readAcademy','innerHTML','eval(','append(channel)'])
Path('Migaku-Player-Shortcuts.txt').write_text(s)
