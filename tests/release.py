"""Verify the old and current Tampermonkey update paths after a build."""
from pathlib import Path
import re
import zipfile

root = Path(__file__).resolve().parents[1]
url = 'https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/'
# Preserve the original identities and beat the last split release on both platforms.
scripts = [
    ('Migaku-Card-Badge', 'Migaku Card Badge', 'local.migaku.card-badge', '1.5.3.1'),
    ('MigakuPopupExtended', 'MigakuPopupExtended', 'http://tampermonkey.net/', '0.7.1'),
    ('Migaku-Custom-Stats', 'Migaku Custom Stats', 'http://tampermonkey.net/', '0.3.0.3'),
    ('Migaku-Mobile', 'Migaku Mobile', 'local.migaku.mobile', '2.0.1'),
]


def version(value):
    return tuple(map(int, value.split('.')))


with zipfile.ZipFile(root / 'Migaku-iPhone-Update.zip') as archive:
    assert archive.testzip() is None
    assert len(archive.namelist()) == 6
    for filename in ['LICENSE', 'THIRD-PARTY-NOTICES.txt']:
        assert archive.read(filename) == (root / filename).read_bytes()
    for label, name, namespace, previous in scripts:
        code = (root / (label + '.user.js')).read_bytes()
        meta = (root / (label + '.meta.js')).read_bytes()
        assert code == (root / 'ios' / (label + '.user.js')).read_bytes()
        assert meta == (root / 'ios' / (label + '.meta.js')).read_bytes()
        assert code == archive.read(name + '.user.js')
        assert code.count(archive.read('LICENSE')) == 1
        header = code.split(b'// ==/UserScript==', 1)[0]
        assert meta == re.sub(rb'(?m)^// @icon +.*\n', b'', header) + b'// ==/UserScript==\n'
        tags = dict(re.findall(r'^// @(\w+) +(.+)$', meta.decode(), re.M))
        assert tags['name'] == name and tags['namespace'] == namespace
        assert version(tags['version']) > version(previous)
        assert tags['updateURL'] == url + label + '.meta.js'
        assert tags['downloadURL'] == url + label + '.user.js'
        assert not {'require','resource'}.intersection(tags)
        assert b'// @include ' not in code
        print(name, tags['version'], 'OK')
