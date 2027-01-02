"""Build the universal scripts, legacy update aliases and ZIP. Run from the repository root with Python 3."""
from pathlib import Path
from stats_decks import with_decks
from notices import GPL, licensed
import base64, gzip, hashlib, json, os, re, sqlite3, textwrap, urllib.request, zipfile

root = Path(__file__).resolve().parents[1]
tools = root / 'tools'
cache = Path(os.environ.get('MIGAKU_BUILD_CACHE',root / '.build'))
cache.mkdir(exist_ok=True, parents=True)
output = root / 'ios'
output.mkdir(exist_ok=True)
# Inline local helpers so each script works on its own.
def source(label):
    code = (root / 'src' / (label + '.js')).read_text(encoding='utf-8')
    for path, needed in [('tools/study-module.js', label != 'Migaku-Mobile'),
                         ('tools/tracking.js', label != 'Migaku-Mobile'),
                         ('tools/snapshot.js', label == 'Migaku-Card-Badge'),
                         ('src/verbs.js', label == 'MigakuPopupExtended'),
                         ('src/mining.js', label == 'Migaku-Card-Badge')]:
        marker = '  // @include ' + path
        if code.count(marker) != int(needed):
            raise ValueError(f'Unexpected {path} marker in {label}')
        if needed:
            helper = (root / path).read_text(encoding='utf-8').rstrip()
            if path == 'src/verbs.js':
                table = '\n' + (root / 'src/verb-lexicon.txt').read_text(encoding='utf-8')
                assert helper.count('/* verb lexicon */') == 1
                helper = helper.replace('/* verb lexicon */', json.dumps(table, ensure_ascii=False))
                helper += '\n/* UniDic 2.1.2 verb data via unidic-lite 1.0.8\n' + unidic_license + '\n*/'
            code = code.replace(marker, textwrap.indent(helper, '  '))
    if label == 'MigakuPopupExtended':
        assert code.count('/* kanji table */') == 1
        code = code.replace('/* kanji table */', json.dumps(dictionary, ensure_ascii=False))
        code = code.replace('  // @kanji-notice', '  /* ' + kanji_notice + ' */')
    return code


for filename, spec in json.loads((tools / 'inputs.json').read_text()).items():
    location = cache / filename
    if not location.exists():
        with urllib.request.urlopen(spec['url'], timeout=45) as response:
            data = response.read()
        if hashlib.sha256(data).hexdigest() != spec['sha256']:
            raise ValueError(f'Upstream changed. Review {filename} before updating its pin.')
        location.write_bytes(data)
    if hashlib.sha256(location.read_bytes()).hexdigest() != spec['sha256']:
        raise ValueError(f'Unexpected file in build cache: {filename}')


def txt(name):
    return ((tools if name == 'kurkle.license' else cache) / name).read_text()


def encode(data):
 b=base64.b64encode(gzip.compress(data,compresslevel=9,mtime=0)).decode()
 assert gzip.decompress(base64.b64decode(b))==data
 return '`\n'+'\n'.join(b[i:i+900] for i in range(0,len(b),900))+'\n`'
def replace_icon(js):
 icon=base64.b64encode((cache/'check-icon').read_bytes()).decode()
 return js.replace('https://study.migaku.com/favicon.ico','data:image/x-icon;base64,'+icon)
stats=txt('stats.js')
head,body=stats.split('// ==/UserScript==',1)
header=replace_icon(re.sub(r'^// @(require|grant|connect)\s+.*\n','',head,flags=re.M))+'// @grant        none\n// ==/UserScript==\n'
header = re.sub(r'(?m)^// @version +.*$', '// @version      0.8.2', header)
# Stats embeds just the three level queries, in their original order.
db=sqlite3.connect('file:'+str(cache/'kanji.db')+'?mode=ro',uri=True)
levels={}
for k,id in [('JOYO',1),('JLPT',2),('KANKEN',3)]:
 q=re.search('const KANJI_BY_'+k+'_QUERY = `([^`]+)`',body).group(1)
 rows=db.execute(q).fetchall()
 assert rows and all(len(r)==2 and len(r[0])==1 and isinstance(r[1],(int,float)) for r in rows)
 print(k,len(rows))
 levels[id]=rows
# Separate offline dictionary for PopupExtended and the local player. Only
# public dictionary fields, with the same five-meaning limit as the popup.
kanji_notice = """KANJIDIC2 readings and English meanings © Electronic Dictionary Research and Development Group.
https://www.edrdg.org/wiki/KANJIDIC_Project.html · https://www.edrdg.org/edrdg/licence.html
Selected and reformatted via Migaku Kanji Addon https://github.com/migaku-official/Migaku-Kanji-Addon
Dictionary data under CC BY-SA 4.0 https://creativecommons.org/licenses/by-sa/4.0/"""
entries = []
for ch, on, kun, meanings, strokes, grade, jlpt in db.execute("""
    SELECT character, onyomi, kunyomi, meanings, stroke_count, grade, jlpt
    FROM characters WHERE grade IS NOT NULL OR jlpt IS NOT NULL OR frequency_rank BETWEEN 1 AND 2500
    ORDER BY character"""):
    on, kun, meanings = map(json.loads, (on, kun, meanings))
    if not meanings or not (on or kun):
        continue
    values = [ch, '|'.join(on), '|'.join(kun), '|'.join(meanings[:5]),
              str(strokes), str(grade or ''), str(jlpt or '')]
    assert len(ch) == 1 and not re.search(r'[\r\n\t]', ''.join(values))
    entries.append('\t'.join(values))
dictionary = '\n' + '\n'.join(entries) + '\n'
print('Offline kanji', len(entries))
db.close()
kanji=json.dumps(levels,ensure_ascii=False,separators=(',',':')).encode()
wasm=(cache/'sql.wasm').read_bytes()
assert wasm[:4]==b'\x00asm'
body=body[:body.index('  var _GM_xmlhttpRequest')] + '''
  const filterCache = new Map();
  async function fetchFilteredKanji(filterId, knownCharacters, learningCharacters) {
    if (filterId === 0) {
      return Array.from(new Set([...knownCharacters, ...learningCharacters]), character => ({character, level:0}));
    }
    if (!filterCache.has(filterId)) {
      const sets = JSON.parse(pako.inflate(decodePortable(portableLevels()),{to:'string'}));
      for (const [id, rows] of Object.entries(sets)) {
        filterCache.set(Number(id), rows.map(([character,level]) => ({character,level})));
      }
    }
    return filterCache.get(filterId) || [];
  }
''' + body[body.index('  const FILTER_OPTIONS = ['):]
# Retain the grid's visual order on a narrow screen. CSS changes only the
# reading view, without writing new coordinates to the user's saved layout.
grid_item='key: l.i,\n          ref_for: true'
css_hook='importCSS(integrationCss);'
assert body.count(grid_item)==body.count(css_hook)==1
body=body.replace(grid_item, grid_item+',\n          style: { order: l.y * 12 + l.x }')
mobile_css=(tools/'stats-mobile.css').read_text(encoding='utf-8')
body=body.replace(css_hook,'importCSS(integrationCss + '+json.dumps(mobile_css)+');')
# The app's other queries stay intact.
i=body.index('  const KANJI_BY_JLPT_QUERY')
j=body.index('  const DECKS_QUERY',i)
body=body[:i]+body[j:]
body=re.sub(r',\n      query: KANJI_BY_[A-Z]+_QUERY','',body)
i=body.index('      const SQL = await initSqlJs({')
j=body.index('      if (!SQL)',i)
body=body[:i]+'''      const SQL = await initSqlJs({wasmBinary:pako.inflate(decodePortable(portableWasm()))});
'''+body[j:]
assert 'KANJI_BY_' not in body and 'KANJI_DB_URL' not in body and 'GM_xmlhttpRequest' not in body
# Share the SPA hooks. The live summary normally needs no chart libraries.
i=body.index('  for (const method of ["pushState", "replaceState"])')
j=body.index('  function scheduleStudyRollover()',i)
route_hooks=body[i:j].replace('scheduleReconcile','onRoute')
body=body[:i]+'''  refreshStats = scheduleReconcile;
  readSavedAccuracy = async lang => {
    try {
      const day = getChartDayNumber(getStudyDate());
      const db = await loadDatabase();
      if (db) return readAccuracy(db, lang, APP_SETTINGS.DEFAULT_DECK_ID, day, day).total;
    } finally {
      if (!mounted && !onStatsRoute()) clearDatabaseCache();
    }
  };
  scheduleReconcile();
'''+body[j:]
assert 'STATS_ROUTE: "/statistic"' in body and body.count('objectStore.getAll()')==1
# Use the same read-only SRS reader as Card Badge, including cancellation
# of stalled opens. Keep the upstream decompression and SQL lifetime.
i = body.index('  function initDB()')
j = body.index('  function decompressData(', i)
body = body[:i] + textwrap.indent((tools / 'snapshot.js').read_text(encoding='utf-8'), '  ') + body[j:]
i = body.index('      idb = await initDB();')
j = body.index('      const decompressedData =', i)
body = body[:i] + '''      const data = await readSnapshot();
      // Some local snapshots already contain the uncompressed SQLite file.
      const raw = data.length >= 100 && new TextDecoder().decode(data.subarray(0, 16)) === "SQLite format 3\\0";
''' + body[j:].replace('const decompressedData = decompressData(data);',
                      'const decompressedData = raw ? data : decompressData(data);', 1)
assert 'const decompressedData = raw ? data' in body
body = body.replace('    let idb = null;\n', '').replace('      idb?.close();\n', '')
assert 'idb.' not in body and 'initDB(' not in body
body=body.replace('function scheduleReconcile() {\n    if (queued) return;',
    'function scheduleReconcile() {\n    if (queued || (!mounted && !onStatsRoute())) return;')
# Preserve the pinned chart's scheduled bars, cumulative line and deck picker.
# Scope all chart changes to Cards Due so upstream changes fail the build.
start = body.index('  async function fetchDueStats(')
chart = body.index('  const _sfc_main$a =', start)
end = body.index('  const CardsDue = ', chart)
due = body[chart:end]
before = body[:chart]
original = 'return { labels, counts, knownCounts, learningCounts };'
assert before.count(original)==1
before = before.replace(original, '''const forecast = readForecast(db, language, deckId, currentDayNumber);
      return { labels, counts, knownCounts, learningCounts, forecast };''')
# Keep enough days to draw the whole estimate even if the last currently
# scheduled card falls in the next few days.
before = before.replace('const extraDays = 5;', 'const extraDays = Math.max(5, forecastDaysAhead - lastNonZeroIndex);')
before = before.replace('endDayNumber = typeof maxDue === "number" ? maxDue : currentDayNumber + forecastDays - 1;',
                        'endDayNumber = Math.max(maxDue || 0, currentDayNumber + forecastDaysAhead);')
for target, edit in [
 ('const cardsDueContainer = vue.ref(null);', 'const outlook = useDueForecast(dueStats, () => dueStatsStore.fetchDueStatsIfNeeded(language.value, selectedDeckId.value));\n      const compactDue = vue.ref(false);\n      const cardsDueContainer = vue.ref(null);'),
 ('let hideDates = false;', 'compactDue.value = cardsDueContainer.value.clientWidth < 480;\n        let hideDates = false;'),
 ('const chartOptions = vue.computed(() => {\n        return {', 'const chartOptions = vue.computed(() => {\n        return outlook.options({'),
 ('        };\n      });\n      return (_ctx, _cache)', '        }, compactDue.value);\n      });\n      return (_ctx, _cache)'),
 ('return { labels, datasets };', '''if (outlook.estimate.value) datasets.push(outlook.line(themeColors.value.accent1));
        return { labels, datasets };'''),
 ('const value = context.parsed.y;', '''const value = context.parsed.y;
                  if (context.dataset.stack === "forecast") return `Forecast: ~${value} cards`;'''),
 ('vue.createElementVNode("div", _hoisted_1$9, [', '''vue.createVNode(outlook.summary),
          vue.createElementVNode("div", _hoisted_1$9, [''')
]:
    assert due.count(target)==1, target
    due = due.replace(target, edit)
i = due.index('footer: function(context) {')
j = due.index('\n              },', i)
due = due[:i] + 'footer: outlook.footer' + due[j:]
helpers = ''.join(textwrap.indent((root/'src'/name).read_text(encoding='utf-8'), '  ') for name in ('forecast.js','retention.js','due-chart.js'))
body = before[:start] + helpers + before[start:] + due + body[end:]
body = with_decks(body, (root / 'src/stats-decks.js').read_text(encoding='utf-8'))
# The accuracy panel shares deck selection without changing saved layouts.
app_marker = '  const _sfc_main = vue.defineComponent({'
grid_marker = '          vue.createVNode(vue.unref(De), {'
assert body.count(app_marker) == body.count(grid_marker) == 1
body = body.replace(app_marker, textwrap.indent((root/'src/review-accuracy.js').read_text(encoding='utf-8'), '  ') + app_marker)
body = body.replace(grid_marker, '          !moveMode.value && vue.h(ReviewAccuracy),\n' + grid_marker)
# Reuse the same-origin API module discovery without requiring PopupExtended.
summary = (tools / 'study-module.js').read_text(encoding='utf-8')
summary += (root/'src/review-summary.js').read_text(encoding='utf-8')
# Use local CommonJS exports to prevent conflicts with the site's globals.
def modulewrap(var, source):
 return '''\nconst '''+var+''' = (() => {
  let module = {exports:{}}, exports = module.exports;
'''+source+'''\n  return module.exports;
})();\n'''
def js(name):
 return re.sub('^//# sourceMappingURL=.*$','',txt(name+'.js'),flags=re.M)
chart=js('chart')
assert chart.count('"undefined"!=typeof window&&(window.Chart=Tn),')==1
chart=chart.replace('"undefined"!=typeof window&&(window.Chart=Tn),','')
libs=js('vue')+'\n;\n'+js('pinia')+'\n;\n'+modulewrap('Chart',chart)+modulewrap('pako',js('pako'))+modulewrap('initSqlJs',js('sql.min'))
licenses=['vue','pinia','chart','kurkle','pako','pako-zlib']
lic='\n\n'.join(n+'\n'+txt(n+'.license').strip() for n in licenses)+'\n\nsql.js\n'+(cache/'sql.license').read_text().strip()
lic += '\n\n' + (tools / 'stats-notices.txt').read_text(encoding='utf-8').strip()
assert '*/' not in lic
# Direct support requests for the fork away from the original author.
header = re.sub(r'^// @supportURL +.*\n', '', header, flags=re.M)
header = re.sub(r'^// @homepageURL +.*$', '// @homepageURL  https://github.com/final-cymbal/migaku-userscripts', header, flags=re.M)

src=header+'''
// Original Migaku Custom Stats 0.3.0. Copyright (C) sguadalupe (SebastianGuadalupe).
// Original script: https://greasyfork.org/scripts/532595
// Upstream source: https://github.com/SebastianGuadalupe/MigakuStats
// Modified by final-cymbal on 2027-01-02 for offline dependencies, shared updates, compact layout, deck filters, forecasts and review accuracy.
// Distributed under the GNU General Public License, version 3, without warranty.
// The full license follows the code. Bundled libraries retain their own notices.
// Source and build instructions: https://github.com/final-cymbal/migaku-userscripts
// Bundled Vue 3.5.44, Pinia 3.0.3, Chart.js 4.5.1 (global assignment removed),
// pako 2.1.0 and sql.js 1.13.0. CSS uses the original DOM fallback.
// The Jōyō, JLPT and Kanken filters use local snapshots of the original queries
// against the public migaku-official/Migaku-Kanji-Addon addon/kanji.db.
// Only characters and numeric ranks are included. No extra download at install.
(function () {
'''+summary+'''
let refreshStats;
const onStatsRoute = () => /^[/]statistic[/]?$/.test(location.pathname);
function onRoute() {
  if (activeSummary || location.pathname.startsWith('/study-summary')) syncReviewSummary();
  if (refreshStats) refreshStats();
  else if (onStatsRoute()) startDashboard();
}
'''+route_hooks+'''
function startDashboard() {
function decodePortable(payload) {
  const text = atob(payload);
  const bytes = new Uint8Array(text.length);
  for (let i=0; i<text.length; i++) bytes[i]=text.charCodeAt(i);
  return bytes;
}
'''+libs+'\n;\n'+body+'''
function portableLevels() {return '''+encode(kanji)+''';}
function portableWasm() {return '''+encode(wasm)+''';}
}
})();

/*
'''+lic+'\n*/\n'
assert not any(x in src for x in ('// @require','// @connect','https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/sql-wasm.wasm','GM_xmlhttpRequest'))

portable_stats=src

src=source('Migaku-Card-Badge')
# Both scripts ship the same pinned SQLite engine. Put its JS loader and WASM
# in one compressed payload, split at the exact byte offset after decompression.
# The worker owns an isolated snapshot and opens it read-only. Let the initial
# sql.js MEMFS import take ownership of its array instead of cloning the whole
# database. Keep normal copy semantics for every other write and for Custom Stats.
loader=(cache/'sql.min.js').read_bytes()
for old, new in [
    (b'function pa(a,b,c,d,e){', b'function pa(a,b,c,d,e,own){'),
    (b'a.Ma.write(a,b,c,d,e,void 0)', b'a.Ma.write(a,b,c,d,e,own)'),
    (b'pa(n,g,0,g.length,0);qa(n)', b'pa(n,g,0,g.length,0,true);qa(n)'),
]:
    if loader.count(old) != 1 or b'if(h)return a.Na=b.subarray(c,c+d)' not in loader:
        raise ValueError('Review the pinned sql.js MEMFS import before updating')
    loader=loader.replace(old,new)
sql=loader+wasm
sha=hashlib.sha256(sql).hexdigest()
license=(cache/'sql.license').read_text().strip()
assert src.strip().endswith('})();')
src=src[:src.rindex('})();')]+'''\n  /* sql.js 1.13.0, dist/sql-wasm.min.js and sql-wasm.wasm
  https://www.npmjs.com/package/sql.js/v/1.13.0
  Modified by final-cymbal on 2026-12-23 to share the worker-owned input buffer.
  '''+license.replace('\n','\n  ')+'''
  */
  function sqlitePackage() {
    return {offset:'''+str(len(loader))+''', digest:"'''+sha+'''", data:'''+encode(sql)+'''};
  }
})();
'''


# One identity and one pair of URLs per script. Older Tampermonkey installations
# may pin the original URLs, so keep publishing identical files under ios/.
url = 'https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/'
unidic_license = (root / 'src/UniDic-BSD.txt').read_text(encoding='utf-8').strip()
scripts = [
    ('Migaku-Card-Badge',src),
    ('Migaku-Custom-Stats',portable_stats),
    ('MigakuPopupExtended',source('MigakuPopupExtended')),
    ('Migaku-Mobile',source('Migaku-Mobile')),
]
third_party = ("""Third-party software in the Migaku userscripts

Card Badge embeds sql.js 1.13.0 with a modified in-memory file import.
Custom Stats includes unmodified sql.js 1.13.0,
Vue 3.5.44, Pinia 3.0.3, Chart.js 4.5.1 (global assignment removed),
@kurkle/color and pako 2.1.0. Additional notices follow those licenses.
Character and rank pairs come from the Migaku Kanji Addon (GPLv3).
https://github.com/migaku-official/Migaku-Kanji-Addon

Original scripts by sguadalupe, modified by final-cymbal on 2027-01-02
https://github.com/SebastianGuadalupe/MigakuPopupExtended
https://github.com/SebastianGuadalupe/MigakuStats
Source, build scripts and pinned library inputs
https://github.com/final-cymbal/migaku-userscripts

""" + kanji_notice + '\n\n' + lic + '\n\nPopupExtended verb data from UniDic 2.1.2 via unidic-lite 1.0.8\n' + unidic_license + '\n').encode('utf-8')
(root / 'THIRD-PARTY-NOTICES.txt').write_bytes(third_party)

with zipfile.ZipFile(root/'Migaku-iPhone-Update.zip','w') as archive:
    for label, script in scripts:
        meta,body = replace_icon(script).split('// ==/UserScript==',1)
        for tag,ext in [('updateURL','.meta.js'),('downloadURL','.user.js')]:
            meta,n = re.subn(r'(?m)^// @'+tag+r' +.*$', '// @'+tag.ljust(13)+url+label+ext,meta)
            assert n == 1
        assert not re.search(r'^// @(require|resource) ',meta,re.M)
        title = re.search(r'(?m)^// @name +(.+)$',meta)[1]
        js = licensed(meta+'// ==/UserScript=='+body).encode('utf-8')
        check = re.sub(r'(?m)^// @icon +.*\n','',meta) + '// ==/UserScript==\n'
        for directory in (root, output):
            (directory/(label+'.user.js')).write_bytes(js)
            (directory/(label+'.meta.js')).write_bytes(check.encode())
        entry = zipfile.ZipInfo(title+'.user.js')
        archive.writestr(entry,js,compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)
        print(title, re.search(r'(?m)^// @version +(.+)$',meta)[1],len(js))

    for filename, data in [('LICENSE', GPL), ('THIRD-PARTY-NOTICES.txt', third_party)]:
        archive.writestr(zipfile.ZipInfo(filename), data, compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)
