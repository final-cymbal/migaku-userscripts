"""Recreate the checked-in verb list from the pinned unidic-lite 1.0.8 sdist.
Usage: python3 tools/verb_lexicon.py /path/to/unidic-lite-1.0.8.tar.gz
https://pypi.org/project/unidic-lite/1.0.8/
UniDic 2.1.2, copyright the UniDic Consortium. See src/UniDic-BSD.txt.
"""
from collections import defaultdict
import hashlib, re, struct, sys, tarfile
from pathlib import Path

src = Path(__file__).resolve().parents[1] / 'src'
archive = Path(sys.argv[1])
if hashlib.sha256(archive.read_bytes()).hexdigest() != 'db9d4572d9fdd4d00a97949d4b0741ec480ee05a7e7e2e32f547500dae27b245':
    raise ValueError('Expected the unidic-lite 1.0.8 sdist')
with tarfile.open(archive, 'r:gz') as package:
    prefix = 'unidic-lite-1.0.8/'
    (src / 'UniDic-BSD.txt').write_bytes(package.extractfile(prefix + 'LICENSE.unidic').read())
    data = package.extractfile(prefix + 'unidic_lite/dicdir/sys.dic').read()

# The final section of the MeCab dictionary holds NUL-separated features.
size = struct.unpack_from('<I', data, 32)[0]
entries = defaultdict(set)
for match in re.compile(rb'[^\0]+').finditer(data, len(data) - size):
    record = match.group()
    if not record.startswith(('動詞,'.encode(), '名詞,普通名詞,サ変'.encode())):
        continue
    f = record.decode().split(',')
    word = f[10]  # orthBase, the spelling before inflection
    if f[0] == '名詞':
        if re.fullmatch('[一-龯]{2,3}|[ァ-ヺ][ァ-ヺー]{1,9}', word):
            entries[word + 'する'].add('s')
    elif f[5] == '終止形-一般' and re.fullmatch('[一-龯][一-龯ぁ-ん々]*[うくぐすつぬぶむる]', word):
        # Keep standard okurigana, including alternate kanji with the same
        # inflection. Discard derived potentials, abbreviations and old spellings.
        # UniDic groups 抑える with 押さえる despite the different okurigana.
        alternate = word == f[7].replace('押さえ', '抑え') and f[6] == f[11]
        if not alternate and re.sub('[一-龯々]+', '#', word) != re.sub('[一-龯々]+', '#', f[7]):
            continue
        if f[4].startswith('五段'):
            entries[word].add('g')
        elif f[4].startswith(('上一段','下一段')) and word.endswith('る') and f[7].endswith('る'):
            # Skip mechanically derived potential forms of other verbs.
            entries[word].add('i')
entries['来る'].add('k')

# Index by initial character. Omit repeated initials, ichidan る and suru する.
groups = defaultdict(list)
for word, kinds in sorted(entries.items()):
    if len(kinds) == 1:
        kind, = kinds
        stem = word[1:].removesuffix({'i':'る', 's':'する'}.get(kind, ''))
        groups[word[0]].append(kind + stem)
result = ''.join(ch + ' ' + ' '.join(items) + '\n' for ch, items in groups.items())
(src / 'verb-lexicon.txt').write_text(result, encoding='utf-8')
print(sum(map(len,groups.values())), 'entries in', len(groups), 'groups')
