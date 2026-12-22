"""Keep standalone downloads self-contained and use one canonical GPL text."""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GPL = (ROOT / 'LICENSE').read_bytes()
if b'*/' in GPL or b'GNU GENERAL PUBLIC LICENSE' not in GPL:
    raise ValueError('Expected the plain GPL text in LICENSE')
FOOTER = '\n/*\n' + GPL.decode('utf-8') + '*/\n'


def desktop_source(filename):
    """Remove only the verified footer while transforming desktop code for iOS."""
    source = (ROOT / filename).read_bytes().decode('utf-8').replace('\r\n', '\n')
    footer = FOOTER.replace('\r\n', '\n')
    if not source.endswith(footer) or source.count(footer) != 1:
        raise ValueError(f'{filename} must end with one copy of the GPL from LICENSE')
    return source[:-len(footer)]


def licensed(source):
    if 'GNU GENERAL PUBLIC LICENSE' in source:
        raise ValueError('Duplicate GPL footer')
    return source.rstrip() + '\n' + FOOTER
