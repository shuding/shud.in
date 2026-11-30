#!/usr/bin/env python3
"""Subset the Chinese fonts per Chinese post. Each post gets:

- a regular subset of Noto Serif SC (Source Han Serif's design) with the
  characters it uses, cut from a slightly heavier weight than 400 so it holds
  up next to Kyoto,
- a bold subset with only its title, heading and **strong** characters,
- TrueType copies for its Open Graph card (Satori can't read WOFF2): the bold
  title and the regular description.

A post loads ~60-200 KB instead of ~14 MB per weight, and adding posts never
makes the others heavier. Run manually after adding or editing a Chinese post:

    python3 -m pip install fonttools brotli
    python3 scripts/subset-zh.py

A post without subsets, or with characters missing from them, falls back to
the system font: it looks mixed until this is re-run, but never breaks.

The source fonts (SIL Open Font License) are downloaded from Google Fonts into
a temporary directory. The OFL asks modified copies not to use the original
name, so the family is renamed.
"""

import glob
import io
import os
import re
import tempfile
import urllib.request

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = os.path.join(os.path.dirname(__file__), '..')
OUT = os.path.join(ROOT, 'public', 'fonts', 'zh')
OG_OUT = os.path.join(ROOT, 'app', '_fonts', 'og', 'zh')
CACHE = os.path.join(tempfile.gettempdir(), 'shud-zh-fonts')

# The weight cut from Noto Serif SC for each face.
WEIGHTS = {'regular': 500, 'bold': 700}
SERIF_CSS = 'https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@' + ';'.join(
    str(weight) for weight in sorted(WEIGHTS.values())
)

FEATURES = ['kern', 'liga', 'locl', 'palt', 'halt', 'vert']
# CJK symbols and punctuation, full-width forms, and the general punctuation
# (dashes, quotes, ellipsis, middle dot) that Chinese text draws from these
# fonts rather than the Latin one.
PUNCTUATION = (
    set(range(0x3000, 0x3040))
    | set(range(0xFF00, 0xFF66))
    | set(range(0x2010, 0x2028))
    | set(range(0x2030, 0x203B))
    | {0x00B7}
)


def cjk(s):
    return {ord(c) for c in s if ord(c) >= 0x2E80} | PUNCTUATION


def meta(text, key):
    match = re.search(key + r""":\s*["']([^"']+)""", text)
    return match.group(1) if match else ''


def chinese_posts():
    """Yield (slug, metadata, characters by face) for each Chinese post."""
    for path in sorted(glob.glob(os.path.join(ROOT, 'app/thoughts/_articles/*.mdx'))):
        with open(path, encoding='utf-8') as f:
            text = f.read()
        if not re.search(r'chinese:\s*true', text):
            continue
        title, description = meta(text, 'title'), meta(text, 'description')
        bold = title + ''.join(re.findall(r'^#{1,3} (.+)$', text, re.M))
        bold += ''.join(re.findall(r'\*\*(.+?)\*\*', text))
        slug = os.path.basename(path)[: -len('.mdx')]
        yield slug, {
            'regular': cjk(text),
            'bold': cjk(bold),
            'og-regular': cjk(description),
            'og-bold': cjk(title),
        }


def download(url, name, headers=None):
    os.makedirs(CACHE, exist_ok=True)
    path = os.path.join(CACHE, name)
    if not os.path.exists(path):
        request = urllib.request.Request(url, headers=headers or {})
        with urllib.request.urlopen(request) as response, open(path, 'wb') as f:
            f.write(response.read())
    return path


def source_fonts():
    """Download the static TTFs once. An old user agent makes Google Fonts
    return whole TTFs instead of sliced WOFF2."""
    request = urllib.request.Request(SERIF_CSS, headers={'User-Agent': 'Mozilla/4.0'})
    css = urllib.request.urlopen(request).read().decode()
    urls = dict(re.findall(r'font-weight: (\d+);\s*src: url\((https://[^)]+\.ttf)\)', css))
    return {
        face: download(urls[str(weight)], f'noto-serif-sc-{weight}.ttf')
        for face, weight in WEIGHTS.items()
    }


def build(source, chars, flavor):
    font = TTFont(source, lazy=False)
    options = subset.Options()
    options.layout_features = FEATURES
    options.hinting = False
    options.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14, 16, 17]
    options.name_languages = [0x409]
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=chars)
    subsetter.subset(font)

    for record in font['name'].names:
        if record.nameID in (1, 3, 4, 6, 16, 17):
            text = record.toUnicode().replace('Noto Serif SC', 'Shud Serif SC')
            record.string = text.replace(' ', '') if record.nameID == 6 else text

    font.flavor = flavor
    buffer = io.BytesIO()
    font.save(buffer)
    return buffer.getvalue()


def write(directory, name, data):
    with open(os.path.join(directory, name), 'wb') as f:
        f.write(data)
    print(f'{name}: {len(data) / 1024:.0f} KB')


def main():
    os.makedirs(OUT, exist_ok=True)
    os.makedirs(OG_OUT, exist_ok=True)
    sources = source_fonts()
    for old in glob.glob(os.path.join(OUT, '*.woff2')) + glob.glob(os.path.join(OG_OUT, '*.ttf')):
        os.remove(old)
    for slug, chars in chinese_posts():
        for face in ('regular', 'bold'):
            write(OUT, f'{slug}-{face}.woff2', build(sources[face], chars[face], 'woff2'))
            data = build(sources[face], chars[f'og-{face}'], None)
            write(OG_OUT, f'{slug}-{face}.ttf', data)


if __name__ == '__main__':
    main()
