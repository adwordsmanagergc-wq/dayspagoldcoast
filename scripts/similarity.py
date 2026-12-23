#!/usr/bin/env python3
"""Pairwise similarity audit for the local pages.

Run after `npm run build`:  python3 scripts/similarity.py [--threshold 0.15]

Takes the rendered <main> of every /day-spa/<slug> and /couples-massage/<slug>
page from .next/server/app, so template text (headings, fact card labels,
the spa list) counts too, then compares every pair of pages with 5-word
shingle Jaccard similarity. Exits non-zero if any pair is above the threshold.
"""
import glob, html, itertools, os, re, sys

ROOT = os.path.join(os.path.dirname(__file__), '..', '.next', 'server', 'app')
K = 5
threshold = float(sys.argv[sys.argv.index('--threshold') + 1]) if '--threshold' in sys.argv else 0.15


def main_text(path):
    h = open(path, encoding='utf-8').read()
    m = re.search(r'<main[^>]*>(.*?)</main>', h, re.S)
    t = m.group(1) if m else h
    t = re.sub(r'<script.*?</script>|<style.*?</style>', ' ', t, flags=re.S)
    t = html.unescape(re.sub(r'<[^>]+>', ' ', t)).lower()
    return re.findall(r"[a-z0-9']+", t)


def shingles(words):
    return {' '.join(words[i:i + K]) for i in range(len(words) - K + 1)}


pages = {}
for kind in ('day-spa', 'couples-massage'):
    for f in glob.glob(os.path.join(ROOT, kind, '*.html')):
        slug = os.path.basename(f)[:-5]
        w = main_text(f)
        pages[f'/{kind}/{slug}'] = (shingles(w), len(w))

if len(pages) < 2:
    sys.exit('No built local pages found. Run `npm run build` first.')

worst = {}
over = []
for (a, (sa, _)), (b, (sb, _)) in itertools.combinations(pages.items(), 2):
    j = len(sa & sb) / len(sa | sb)
    for p, q in ((a, b), (b, a)):
        if j > worst.get(p, (0, ''))[0]:
            worst[p] = (j, q)
    if j > threshold:
        over.append((j, a, b))

over.sort(reverse=True)
vals = sorted(v[0] for v in worst.values())
print(f'{len(pages)} pages, {len(pages) * (len(pages) - 1) // 2} pairs compared')
print(f'highest pair: {vals[-1]:.1%}   median page max: {vals[len(vals) // 2]:.1%}   threshold: {threshold:.0%}')
words = sorted(n for _, n in pages.values())
print(f'words per page (main content): min {words[0]}, median {words[len(words) // 2]}, max {words[-1]}')
print('top 10 most similar pairs:')
for j, a, b in sorted(((worst[p][0], p, worst[p][1]) for p in worst), reverse=True)[:20:2]:
    print(f'  {j:.1%}  {a}  <>  {b}')
if over:
    print(f'\n{len(over)} pairs over threshold')
    for j, a, b in over[:40]:
        print(f'  {j:.1%}  {a}  <>  {b}')
    sys.exit(1)
print('\nall pairs under threshold')
