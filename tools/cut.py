#!/usr/bin/env python3
"""Cuts the long recordings in raw/ into one small MP3 per sound, word and line.

Run from the repo root:  python3 tools/cut.py
Every recording is a list with long pauses, so the gaps say where to cut.
lines1 and lines3 have pauses inside their lines too, so their cut points are written down.
"""
import os, shutil, subprocess
import numpy as np

SR = 44100
WORDS1 = 'sun sock soap ant apple arrow tap tent tin pig pan pin igloo insect ink net nest nut'.split()
WORDS2 = 'nap sit cat hat dog frog van moon spoon clock pip nat tip'.split()
WORDS3 = 'mountain mouse duck dinosaur snake mat sad dad map'.split()
WORDS4 = 'goat gate octopus orange cup car king key kite umbrella underpants ball bus bed box fish fox fan'.split()
WORDS5 = 'egg elephant envelope leaf lion log hen house ring rocket rainbow jam jug jet volcano yoyo yak web'.split()
WORDS6 = 'worm zebra zip ship shoe shell thumb three cheese chick chips queen quilt six sink bag pen moth'.split()
LINES1 = 'welcome back check learn rub yousay feed catch ear rhyme'.split()
LINES1_CUTS = [8.4, 12.5, 19.3, 22.2, 25.7, 28.3, 34.5, 38.4, 45.05]
LINES3 = 'ends two build built'.split()
LINES3_CUTS = [6.7, 12.6, 17.1]
LINES4 = ['sleepy']
LINES2 = 'push make yes thatsit goodlistening workedout again sticker bloom bye wear more lovely another thanks'.split()
# Best take first. (recording, position in it). Picked by measuring how voiced each one is:
# a pure s, t or p has no voice in it at all, so any "uh" on the end shows up.
SOUNDS = {
    's': [('ph1', 0), ('ph2', 0), ('ph3', 0), ('ph1', 6)],
    'm': [('md1', 2), ('md1', 0), ('md2', 0), ('md2', 4)],
    'd': [('md2', 1), ('md2', 3), ('md1', 1), ('md1', 3)],
    'a': [('ph1', 1), ('ph3', 1), ('ph2', 1), ('ph1', 7)],
    't': [('ph1', 8), ('ph1', 2), ('ph3', 2), ('ph2', 8)],
    'p': [('ph1', 3), ('ph3', 3), ('ph1', 9), ('ph2', 3)],
    'i': [('ph3', 4), ('ph1', 4), ('ph2', 4), ('ph1', 10)],
    'n': [('ph1', 5), ('ph2', 5), ('ph3', 5), ('ph1', 11)],
    'g': [('g2', 8), ('g1', 0), ('g3', 8), ('g2', 0)],
    'o': [('g1', 1), ('g1', 9), ('g3', 1), ('g2', 9)],
    'c': [('g1', 2), ('g2', 2), ('g3', 2), ('g1', 10)],
    'k': [('g2', 10), ('g3', 10), ('g1', 10), ('g2', 2)],
    'u': [('g1', 3), ('g1', 11), ('g3', 3), ('g2', 11)],
    'b': [('g3', 4), ('g1', 4), ('g2', 4), ('g1', 12)],
    'f': [('g2', 13), ('g2', 5), ('g1', 5), ('g3', 5)],
    'e': [('g1', 6), ('g2', 6), ('g3', 6), ('g1', 14)],
    'l': [('g2', 7), ('g1', 7), ('g3', 7), ('g1', 15)],
    'h': [('h1', 0), ('h3', 0), ('h1', 7), ('h2', 0)],
    'r': [('h1', 1), ('h2', 1), ('h3', 1), ('h2', 8)],
    # Only two takes of j and three of th had no "uh" on the end, so those repeat.
    'j': [('h1', 2), ('h1', 9), ('h1', 2), ('h1', 9)],
    'v': [('h3', 10), ('h1', 3), ('h2', 3), ('h3', 3)],
    'y': [('h1', 4), ('h1', 11), ('h2', 11), ('h3', 4)],
    'w': [('h3', 5), ('h3', 12), ('h1', 12), ('h1', 5)],
    'z': [('h1', 6), ('h2', 6), ('h3', 6), ('h1', 13)],
    'x': [('x1', 0), ('x1', 7), ('x3', 0), ('x3', 7)],
    'sh': [('x1', 1), ('x3', 1), ('x3', 8), ('x1', 8)],
    'th': [('x2', 2), ('x2', 10), ('x2', 3), ('x2', 2)],
    'ch': [('x1', 3), ('x1', 10), ('x3', 3), ('x3', 10)],
    'qu': [('x1', 4), ('x1', 11), ('x3', 4), ('x3', 11)],
    'ng': [('x3', 5), ('x1', 5), ('x3', 12), ('x1', 12)],
    'nk': [('x3', 6), ('x1', 6), ('x3', 13), ('x1', 13)],
}
# How many pieces each sound recording should fall into. x2 has one th too many.
PIECES = {'md': 6, 'ph': 12, 'g': 16, 'h': 14, 'x': 14, 'x2': 15}

def load(name):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'raw/{name}.mp3', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)

def pieces(x, floor=-45, gap=0.35):
    hop = SR // 100
    db = [20 * np.log10(np.sqrt(np.mean(x[i:i + hop] ** 2)) + 1e-9) for i in range(0, len(x) - hop, hop)]
    out, start, last = [], None, None
    for i, v in enumerate(db):
        if v > floor:
            start = i if start is None else start
            last = i
        elif start is not None and (i - last) / 100 > gap:
            out.append((start * hop, (last + 1) * hop)); start = None
    if start is not None:
        out.append((start * hop, (last + 1) * hop))
    return out

def save(x, a, b, path, loud=-20, peak=0.89):
    a, b = max(0, a - int(.03 * SR)), min(len(x), b + int(.06 * SR))
    y = x[a:b].copy()
    fade = int(.008 * SR)
    y[:fade] *= np.linspace(0, 1, fade)
    y[-fade * 3:] *= np.linspace(1, 0, fade * 3)
    active = y[np.abs(y) > 10 ** (-45 / 20)]
    gain = 10 ** (loud / 20) / (np.sqrt(np.mean(active ** 2)) + 1e-9)
    y *= min(gain, peak / (np.abs(y).max() + 1e-9))
    y = np.concatenate([y, np.zeros(int(.03 * SR), np.float32)]).astype(np.float32)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-i', '-', '-b:a', '80k', path],
                   input=y.tobytes(), check=True)

def by_gaps(name, labels, folder):
    x = load(name)
    found = pieces(x)
    if len(found) != len(labels):
        raise SystemExit(f'{name}: expected {len(labels)} pieces, found {len(found)}')
    for label, (a, b) in zip(labels, found):
        save(x, a, b, f'audio/{folder}/{label}.mp3')

shutil.rmtree('audio', ignore_errors=True)
for folder in ('word', 'line', 'sound'):
    os.makedirs(f'audio/{folder}')
by_gaps('words1', WORDS1, 'word')
by_gaps('words2', WORDS2, 'word')
by_gaps('words3', WORDS3, 'word')
by_gaps('words4', WORDS4, 'word')
by_gaps('words5', WORDS5, 'word')
by_gaps('words6', WORDS6, 'word')
by_gaps('lines2', LINES2, 'line')
for name, labels, cuts in (('lines1', LINES1, LINES1_CUTS), ('lines3', LINES3, LINES3_CUTS), ('lines4', LINES4, [])):
    x = load(name)
    edges = [0] + [int(t * SR) for t in cuts] + [len(x)]
    for label, a, b in zip(labels, edges, edges[1:]):
        inside = pieces(x[a:b])
        save(x, a + inside[0][0], a + inside[-1][1], f'audio/line/{label}.mp3')
takes = {}
for letter, picks in SOUNDS.items():
    for n, (rec, at) in enumerate(picks, 1):
        if rec not in takes:
            x = load(rec); takes[rec] = (x, pieces(x))
            assert len(takes[rec][1]) == PIECES.get(rec, PIECES.get(rec[:-1])), rec
        x, p = takes[rec]
        save(x, *p[at], f'audio/sound/{letter}{n}.mp3', loud=-18)
print(sum(len(f) for _, _, f in os.walk('audio')), 'clips')
