"""Build the portable iPhone scripts and ZIP. Run from the repository root with Python 3."""
from pathlib import Path
from notices import GPL, desktop_source, licensed
import base64, gzip, hashlib, json, os, re, sqlite3, textwrap, urllib.request, zipfile

root = Path(__file__).resolve().parents[1]
tools = root / 'tools'
cache = Path(os.environ.get('MIGAKU_BUILD_CACHE',root / '.build'))
cache.mkdir(exist_ok=True, parents=True)
output = root / 'ios'
output.mkdir(exist_ok=True)
# Ship both pickers without a cross-script dependency or an extra @require.
shared = textwrap.indent((tools / 'tracking.js').read_text(encoding='utf-8'), '  ')
for name in ['Migaku-Card-Badge.user.js', 'MigakuPopupExtended.user.js']:
    path = root / name
    original = path.read_text(encoding='utf-8')
    begin = '  // BEGIN shared tracking (generated from tools/tracking.js)\n'
    end = '  // END shared tracking\n'
    if original.count(begin) != 1 or original.count(end) != 1:
        raise ValueError(f'Missing tracking markers in {name}')
    updated = original.split(begin)[0] + begin + shared + end + original.split(end)[1]
    if updated != original:
        path.write_text(updated, encoding='utf-8')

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
# Include the results of only the three level queries, in the same order used
# by the original script. No meanings, stories or study data are embedded.
db=sqlite3.connect('file:'+str(cache/'kanji.db')+'?mode=ro',uri=True)
levels={}
for k,id in [('JOYO',1),('JLPT',2),('KANKEN',3)]:
 q=re.search('const KANJI_BY_'+k+'_QUERY = `([^`]+)`',body).group(1)
 rows=db.execute(q).fetchall()
 assert rows and all(len(r)==2 and len(r[0])==1 and isinstance(r[1],(int,float)) for r in rows)
 print(k,len(rows))
 levels[id]=rows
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
// Modified by final-cymbal on 2026-12-22 for offline dependencies, iPhone updates and a compact mobile layout.
// Distributed under the GNU General Public License, version 3, without warranty.
// The full license follows the code. Bundled libraries retain their own notices.
// Source and build instructions: https://github.com/final-cymbal/migaku-userscripts
// Bundled Vue 3.5.44, Pinia 3.0.3, Chart.js 4.5.1 (global assignment removed),
// pako 2.1.0 and sql.js 1.13.0. CSS uses the original DOM fallback.
// The Jōyō, JLPT and Kanken filters use local snapshots of the original queries
// against the public migaku-official/Migaku-Kanji-Addon addon/kanji.db.
// Only characters and numeric ranks are included. No extra download at install.
(function () {
function decodePortable(payload) {
  const text = atob(payload);
  const bytes = new Uint8Array(text.length);
  for (let i=0; i<text.length; i++) bytes[i]=text.charCodeAt(i);
  return bytes;
}
'''+libs+'\n;\n'+body+'''
function portableLevels() {return '''+encode(kanji)+''';}
function portableWasm() {return '''+encode(wasm)+''';}
})();

/*
'''+lic+'\n*/\n'
assert not any(x in src for x in ('// @require','// @connect','https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/sql-wasm.wasm','GM_xmlhttpRequest'))

portable_stats=src

src=desktop_source('Migaku-Card-Badge.user.js')
sql=(cache/'sql-asm.js').read_bytes()
sha=hashlib.sha256(sql).hexdigest()
assert sha in src
license=(cache/'sql.license').read_text().strip()
payload=base64.b64encode(gzip.compress(sql,compresslevel=9,mtime=0)).decode()
wrapped="\n".join(textwrap.wrap(payload,1000))
assert gzip.decompress(base64.b64decode(wrapped))==sql
src=re.sub(r'^// @grant .*?\n// @grant .*?\n// @resource .*?\n','// @grant        none\n',src,flags=re.M)
src=src.replace("const page = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;", "const page = window;")
src=src.replace("const lib = GM_getResourceText('sqlite');","const lib = await embeddedSql();\n      if (session !== active) return;")
src=src.replace('  async function load(session) {', '''  // Portable build for local Tampermonkey import. The SQL library, compressed
  // with gzip, is included at the bottom of this script. No external @resource.
  async function embeddedSql() {
    const binary = atob(embeddedSqlBase64());
    const bytes = new Uint8Array(binary.length);
    for (let i=0; i<binary.length; i++) bytes[i] = binary.charCodeAt(i);
    const decoded = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    const lib = await new Response(decoded).arrayBuffer();
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256',lib));
    if (Array.from(digest, b => b.toString(16).padStart(2, '0')).join('') !==
        'HASH') throw new Error('library');
    return lib;
  }

  async function load(session) {'''.replace('HASH',sha))
assert src.strip().endswith('})();')
src=src[:src.rindex('})();')]+'''\n  /* sql.js 1.13.0, dist/sql-asm.js from https://www.npmjs.com/package/sql.js/v/1.13.0
  '''+license.replace('\n','\n  ')+'''
  */
  function embeddedSqlBase64() {
    return `
'''+wrapped+'''
`;
  }
})();
'''


# Keep the install identity from the old ZIP. Updates must stay on the
# portable tracks and must not silently switch back to desktop dependencies.
url = 'https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/ios/'
scripts = [
    ('Migaku-Card-Badge',src,'.1'),
    ('Migaku-Custom-Stats',portable_stats,'.3'),
    ('MigakuPopupExtended',desktop_source('MigakuPopupExtended.user.js'),''),
    ('Migaku-Mobile',desktop_source('Migaku-Mobile.user.js'),''),
]
third_party = ("""Third-party software in the iPhone userscripts

Card Badge embeds sql.js 1.13.0. Custom Stats includes sql.js 1.13.0,
Vue 3.5.44, Pinia 3.0.3, Chart.js 4.5.1 (global assignment removed),
@kurkle/color and pako 2.1.0. Additional notices follow those licenses.
Character and rank pairs come from the Migaku Kanji Addon (GPLv3).
https://github.com/migaku-official/Migaku-Kanji-Addon

Original scripts by sguadalupe, modified by final-cymbal on 2026-12-22
https://github.com/SebastianGuadalupe/MigakuPopupExtended
https://github.com/SebastianGuadalupe/MigakuStats
Source, build scripts and pinned library inputs
https://github.com/final-cymbal/migaku-userscripts

""" + lic + '\n').encode('utf-8')
(root / 'THIRD-PARTY-NOTICES.txt').write_bytes(third_party)

with zipfile.ZipFile(root/'Migaku-iPhone-Update.zip','w') as archive:
    for label, script, extra_version in scripts:
        meta,body = replace_icon(script).split('// ==/UserScript==',1)
        if extra_version:
            meta = re.sub(r'(?m)^(// @version +[0-9.]+)$',r'\g<1>' + extra_version,meta)
        for tag,ext in [('updateURL','.meta.js'),('downloadURL','.user.js')]:
            meta,n = re.subn(r'(?m)^// @'+tag+r' +.*$', '// @'+tag.ljust(13)+url+label+ext,meta)
            assert n == 1
        assert not re.search(r'^// @(require|resource) ',meta,re.M)
        title = re.search(r'(?m)^// @name +(.+)$',meta)[1]
        js = licensed(meta+'// ==/UserScript=='+body).encode('utf-8')
        check = re.sub(r'(?m)^// @icon +.*\n','',meta) + '// ==/UserScript==\n'
        (output/(label+'.user.js')).write_bytes(js)
        (output/(label+'.meta.js')).write_bytes(check.encode())
        entry = zipfile.ZipInfo(title+'.user.js')
        archive.writestr(entry,js,compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)
        print(title, re.search(r'(?m)^// @version +(.+)$',meta)[1],len(js))

    for filename, data in [('LICENSE', GPL), ('THIRD-PARTY-NOTICES.txt', third_party)]:
        archive.writestr(zipfile.ZipInfo(filename), data, compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)
