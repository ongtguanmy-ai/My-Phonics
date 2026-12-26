#!/usr/bin/env python3
"""Turns the painted originals into game pictures.

python3 tools/pictures.py FOLDER   (the green-screen paintings, named as in PAINTED below)
Cuts out the green, and keeps only the mouth from each talking picture, so it can be laid over the first one.
"""
import pathlib, sys
from multiprocessing import Pool
import numpy as np
from PIL import Image, ImageFilter
src = pathlib.Path(sys.argv[1])
out = pathlib.Path(__file__).resolve().parent.parent / 'pictures'
# name: (mouth shut, mouth open, box round the mouth, in the 2000 px original)
PAINTED = {
    'pip': ('2.jpg', '3.jpg', (1130, 790, 1470, 1110)),
    'nat': ('6.jpg', '7.jpg', (985, 868, 1290, 1085)),
    'tip': ('9.jpg', '8.jpg', (530, 700, 930, 1000)),
}
HIGH = 1000

def cut(path):
    x = np.asarray(Image.open(path).convert('RGB')).astype(np.float32) / 255
    r, g, b = x[..., 0], x[..., 1], x[..., 2]
    other = np.maximum(r, b)
    alpha = 1 - np.clip((g - other - .06) / .74, 0, 1)
    # Take the green out of soft edges, then undo the mixing so hair keeps its own colour.
    a = np.maximum(alpha, .02)[..., None]
    rgb = np.clip((x - (1 - alpha[..., None]) * np.array([0, 1, 0], np.float32)) / a, 0, 1)
    rgb[..., 1] = np.minimum(rgb[..., 1], np.maximum(rgb[..., 0], rgb[..., 2]) * 1.0)
    alpha[alpha < .06] = 0
    return np.dstack([rgb, alpha])

def picture(a): return Image.fromarray((np.clip(a, 0, 1) * 255).round().astype(np.uint8), 'RGBA')

for name, (shut, opened, (l, t, r, b)) in PAINTED.items():
    s, o = cut(src / shut), cut(src / opened)
    ys, xs = np.where(s[..., 3] > .1)
    x0, x1, y0, y1 = xs.min() - 6, xs.max() + 6, ys.min() - 6, ys.max() + 6
    k = HIGH / (y1 - y0)
    size = (round((x1 - x0) * k), HIGH)
    picture(s[y0:y1, x0:x1]).resize(size, Image.LANCZOS).save(out / f'{name}.webp', quality=84, method=6)
    fade = Image.new('L', (r - l, b - t), 0)
    fade.paste(255, (18, 18, r - l - 18, b - t - 18))
    m = o[t:b, l:r].copy()
    m[..., 3] *= np.asarray(fade.filter(ImageFilter.GaussianBlur(7))) / 255
    w, h = round((r - l) * k), round((b - t) * k)
    picture(m).resize((w, h), Image.LANCZOS).save(out / f'{name}-talk.webp', quality=88, method=6)
    print(name, size, 'mouth at', [round(v, 1) for v in ((l - x0) * k, (t - y0) * k, (r - l) * k, (b - t) * k)], 'offset', x0, y0, round(k, 4))
for name, file, width in (('wide', '4.jpg', 1800), ('tall', '5.jpg', 1125)):
    im = Image.open(src / file).convert('RGB')
    im.resize((width, round(im.height * width / im.width)), Image.LANCZOS).save(out / f'{name}.webp', quality=82, method=6)

# The word pictures: nine to a sheet, left to right and top to bottom.
SHEETS = {
    '22.jpg': 'mouse dog duck pig goat cat fox hen lion', '21.jpg': 'elephant yak zebra chick fish octopus worm ant moth',
    '20.jpg': 'king queen dad sad sit nap thumb bed quilt', '19.jpg': 'car bus van jet ship rocket kite ball yoyo',
    '18.jpg': 'cup jug jam pan spoon tin cheese chips egg', '17.jpg': 'house gate sink tap clock fan box bag log',
    '16.jpg': 'sock shoe hat underpants umbrella ring key zip pin', '15.jpg': 'sun moon volcano igloo tent nest net web shell',
    '14.jpg': 'pen ink envelope map mat soap nut arrow', '13.jpg': 'snake dinosaur frog insect leaf apple orange rainbow mountain',
}
WORD = 400
(out / 'words').mkdir(exist_ok=True)

def cut_pink(path):
    x = np.asarray(Image.open(path).convert('RGB')).astype(np.float32) / 255
    alpha = 1 - np.clip((np.minimum(x[..., 0], x[..., 2]) - x[..., 1] - .06) / .74, 0, 1)
    rgb = np.clip((x - (1 - alpha[..., None]) * np.array([1, 0, 1], np.float32)) / np.maximum(alpha, .02)[..., None], 0, 1)
    spill = np.maximum(np.minimum(rgb[..., 0], rgb[..., 2]) - rgb[..., 1], 0)
    rgb[..., 0] -= spill
    rgb[..., 2] -= spill
    alpha[alpha < .06] = 0
    return np.dstack([rgb, alpha])

def trim(a, least=.25):
    ys, xs = np.where(a[..., 3] > least)
    return a[max(ys.min() - 5, 0):ys.max() + 6, max(xs.min() - 5, 0):xs.max() + 6]

def scaled(a, size):
    # Resize with the colour weighted by how solid it is, so no dark or green rim appears.
    a = a.copy()
    a[..., :3] *= a[..., 3:]
    layers = [np.asarray(Image.fromarray(a[..., i]).resize(size, Image.LANCZOS)) for i in range(4)]
    r = np.dstack(layers)
    r[..., :3] /= np.maximum(r[..., 3:], .004)
    return np.clip(r, 0, 1)

def words_from(file):
    sheet = (cut_pink if file == '13.jpg' else cut)(src / file)
    step = sheet.shape[0] / 3
    for i, w in enumerate(SHEETS[file].split()):
        y, x = round(i // 3 * step), round(i % 3 * step)
        a = trim(sheet[y:y + round(step), x:x + round(step)])
        k = (WORD - 8) / max(a.shape[:2])
        a = scaled(a, (round(a.shape[1] * k), round(a.shape[0] * k)))
        square = np.zeros((WORD, WORD, 4), np.float32)
        t, l = (WORD - a.shape[0]) // 2, (WORD - a.shape[1]) // 2
        square[t:t + a.shape[0], l:l + a.shape[1]] = a
        picture(square).save(out / 'words' / f'{w}.webp', quality=82, method=6)

with Pool(4) as pool:
    pool.map(words_from, SHEETS)
