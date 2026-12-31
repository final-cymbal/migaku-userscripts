from pathlib import Path
from notices import licensed, standalone_source
src=standalone_source('MigakuPopupExtended.user.js')
def part(start,end): return src[src.index(start):src.index(end,src.index(start)+len(start))]
s="""// Migaku local player · popup shortcuts. Run as a DevTools Snippet in the player.
// Adapted from MigakuPopupExtended 0.1.0. Copyright (C) sguadalupe (SebastianGuadalupe).
// Upstream project: https://github.com/SebastianGuadalupe/MigakuPopupExtended
// Modified by final-cymbal on 2026-12-31 for the local player and its shortcuts.
// Distributed under the GNU General Public License, version 3, without warranty.
// The full license follows the code. Bundled libraries retain their own notices.
// Source and build instructions: https://github.com/final-cymbal/migaku-userscripts
// On clicking 漢, look up local readings first. KanjiAPI fills gaps online. No account or extension APIs.
(() => {
  'use strict';
  if (location.protocol !== 'chrome-extension:' || location.hostname !== 'dmeppfcidcpcocleneopiblmpnbokhep' ||
      location.pathname !== '/pages/player/index.html') return;
  if (document.documentElement.hasAttribute('data-mpkt-player')) return;
  document.documentElement.setAttribute('data-mpkt-player','1');
""" + part('  const POPUP_SELECTOR','  // Kanji Academy is read') + part('  function academyLink','  function directParams') + part('  function normalizeApiResponse','  function requestKanji')
s+="""
  async function lookupRemote(character) {
    try {
      const response = await fetch('https://kanjiapi.dev/v1/kanji/' + encodeURIComponent(character), {
        credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(3500)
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
    return null;
  }
  function fetchKanjiRows(chars) {
    return chars.map(character => memoryCache.get(character) || bundledKanji(character) ||
      (navigator.onLine === false ? {character,unavailable:true} : {character,loading:lookupRemote(character)}));
  }
"""
s+=part('  function cleanText','    if (!rows.some(r => r.academy)')+'  }\n'
s+=part('  function createReadingLine','  function popupParams')
s+=part('  async function showKanjiTab','    if (IS_STUDY && !nextCheck)')
s+=part('    const rows = fetchKanjiRows(characters);','    if (lookup) {')
s+="""
    for (const row of injectedPanel.querySelectorAll('.MPKT__row')) {
      const ch = row.querySelector('.MPKT__character').textContent;
      row.querySelector('.MPKT__content').append(academyLink(ch));
    }
  }
"""
s+=part('  function createKanjiTab','  // SRS uses')+part('  function start()','    registerWordOwner();')+part('    observeRoot(document);','  if (maybeWordViewer())')+'  start();\n})();\n'
s=s.replace("  const pendingRequests = new Map();\n","")
s=s.replace(part('    .MPKT__edit {','    .${INJECTED_TAB_CLASS}['),'').replace(part('    .MPKT__note {','    .MPKT__notesLink'),'')
assert not any(x in s for x in ['GM_','CardMgr','IS_STUDY','readAcademy','innerHTML','eval(','append(channel)'])
Path('Migaku-Player-Shortcuts.txt').write_bytes(licensed(s).encode('utf-8'))
