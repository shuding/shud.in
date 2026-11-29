#!/usr/bin/env python3
"""Subset Noto Serif SC (Source Han Serif's design) to the characters used by
the Chinese posts, so those pages load ~230 KB per weight instead of ~14 MB.
Run manually after adding or editing a Chinese post:

    python3 -m pip install fonttools brotli
    python3 scripts/subset-zh.py

Characters missing from the subset fall back to the system font, so a stale
subset never breaks a page, it only looks mixed until this is re-run.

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
OUT = os.path.join(ROOT, 'app', '_fonts', 'subset')
CACHE = os.path.join(tempfile.gettempdir(), 'shud-noto-serif-sc')
WEIGHTS = [400, 600]
CSS_URL = 'https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;600'

FEATURES = ['kern', 'liga', 'locl', 'palt', 'halt', 'vert']
# CJK symbols and punctuation, and full-width forms.
PUNCTUATION = set(range(0x3000, 0x3040)) | set(range(0xFF00, 0xFF66))


def chinese_characters():
    chars = set()
    for path in glob.glob(os.path.join(ROOT, 'app/thoughts/_articles/*.mdx')):
        with open(path, encoding='utf-8') as f:
            text = f.read()
        if re.search(r'chinese:\s*true', text):
            chars |= {ord(c) for c in text if ord(c) >= 0x2E80}
    return chars | PUNCTUATION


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


def main():
    os.makedirs(OUT, exist_ok=True)
    chars = chinese_characters()
    for weight, source in source_fonts().items():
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
        path = os.path.join(OUT, f'serif-sc-{weight}.woff2')
        with open(path, 'wb') as f:
            f.write(buffer.getvalue())
        print(f'serif-sc-{weight}.woff2: {len(buffer.getvalue()) / 1024:.0f} KB, '
              f'{len(set(font.getBestCmap()) & chars)} characters')


if __name__ == '__main__':
    main()
