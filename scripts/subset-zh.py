#!/usr/bin/env python3
"""Subset Noto Serif SC (Source Han Serif's design) per Chinese post: each post
gets its own regular subset of the characters it uses, and a bold subset of
only its heading and bold-text characters. A post loads ~60-200 KB instead of ~14 MB per
weight, and adding posts never makes the others heavier. Run manually after
adding or editing a Chinese post:

    python3 -m pip install fonttools brotli
    python3 scripts/subset-zh.py

A post without subsets, or with characters missing from them, falls back to
the system font: it looks mixed until this is re-run, but never breaks.

The source fonts are downloaded from Google Fonts (SIL Open Font License) into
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
CACHE = os.path.join(tempfile.gettempdir(), 'shud-noto-serif-sc')
WEIGHTS = [400, 700]
CSS_URL = 'https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;700'

FEATURES = ['kern', 'liga', 'locl', 'palt', 'halt', 'vert']
# CJK symbols and punctuation, full-width forms, and the general punctuation
# (dashes, quotes, ellipsis, middle dot) that Chinese text draws from this
# font rather than the Latin one.
PUNCTUATION = (
    set(range(0x3000, 0x3040))
    | set(range(0xFF00, 0xFF66))
    | set(range(0x2010, 0x2028))
    | set(range(0x2030, 0x203B))
    | {0x00B7}
)


def chinese_posts():
    """Yield (slug, text characters, bold characters) for each Chinese post.
    Bold covers the title, headings and **strong** text."""
    for path in sorted(glob.glob(os.path.join(ROOT, 'app/thoughts/_articles/*.mdx'))):
        with open(path, encoding='utf-8') as f:
            text = f.read()
        if not re.search(r'chinese:\s*true', text):
            continue
        title = re.search(r"title:\s*[\"']([^\"']+)", text)
        headings = ''.join(re.findall(r'^#{1,3} (.+)$', text, re.M))
        headings += title.group(1) if title else ''
        bold = headings + ''.join(re.findall(r'\*\*(.+?)\*\*', text))
        cjk = lambda s: {ord(c) for c in s if ord(c) >= 0x2E80}
        slug = os.path.basename(path)[: -len('.mdx')]
        yield slug, cjk(text) | PUNCTUATION, cjk(bold) | PUNCTUATION


def source_fonts():
    """Download the static TTFs once. An old user agent makes Google Fonts
    return whole TTFs instead of sliced WOFF2."""
    os.makedirs(CACHE, exist_ok=True)
    request = urllib.request.Request(CSS_URL, headers={'User-Agent': 'Mozilla/4.0'})
    css = urllib.request.urlopen(request).read().decode()
    paths = {}
    for weight, url in zip(WEIGHTS, re.findall(r'url\((https://[^)]+\.ttf)\)', css)):
        path = os.path.join(CACHE, f'noto-serif-sc-{weight}.ttf')
        if not os.path.exists(path):
            urllib.request.urlretrieve(url, path)
        paths[weight] = path
    return paths


def build(source, chars):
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

    font.flavor = 'woff2'
    buffer = io.BytesIO()
    font.save(buffer)
    return buffer.getvalue()


def main():
    os.makedirs(OUT, exist_ok=True)
    sources = source_fonts()
    for old in glob.glob(os.path.join(OUT, '*.woff2')):
        os.remove(old)
    for slug, text, bold in chinese_posts():
        for weight, chars in ((400, text), (700, bold)):
            data = build(sources[weight], chars)
            with open(os.path.join(OUT, f'{slug}-{weight}.woff2'), 'wb') as f:
                f.write(data)
            print(f'{slug}-{weight}.woff2: {len(data) / 1024:.0f} KB')


if __name__ == '__main__':
    main()
