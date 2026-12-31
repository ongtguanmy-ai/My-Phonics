# My-Phonics: The Snow Garden

A phonics game for a 4 year old getting ready for Reception. A garden is buried in snow, and every letter sound she learns wakes up a patch of it.

It follows the Read Write Inc. Phonics order, so it matches school. It covers all of Set 1: **m a s d t i n p g o c k u b f e l h r j v y w z x sh th ch qu ng nk**. Sets 2 and 3, red words and sentences are not in it yet. It is not an official Read Write Inc. product.

## A visit

1. The first time only: a listening check, to skip what she already knows.
2. Up to two new sounds. She hears the sound, rubs the snow off the letter, then says it.
3. Games: feed Nat things that start (or end) with the sound, catch the right snowball, work out Tip's slow talking, find the rhyme, push the sledge to blend a word, build a word she hears. Blending starts after m a s d t, and words with four sounds wait until she has met 20.
4. She picks a sticker, gets three stars, and the garden blooms.

After two visits in a day Pip falls asleep until tomorrow. Dressing up, stickers and the garden sounds still work, and the grown-ups page can allow one more visit.

Missed sounds come back next visit. Known ones come back after longer and longer gaps. Nothing is ever taken away.

**Grown-ups:** hold the button at the top right to see which sounds she knows, choose between voice takes, or record your own. Progress stays on the device.

## Working on it

There is nothing to install.

- `python3 -m http.server` then open http://localhost:8000
- `npm test` checks the lesson planning
- `npm run build` updates the offline file list. Run it after any change
- `python3 tools/cut.py` cuts the voice recordings in `raw/` into `audio/` (needs ffmpeg and numpy)
- `python3 tools/pictures.py FOLDER` cuts the painted characters and word pictures off their plain backgrounds into `pictures/` (needs numpy and Pillow). The paintings were made with Gemini
- `python3 tools/wear.py SHEET.jpg` fits the painted clothes to Pip
- `node tools/icons.cjs` redraws the home-screen icons (needs Playwright)

To add a sound: add it to `js/words.js`, its strokes to `js/art.js`, its pictures to `pictures/words`, a listening tip to `js/app.js`, and its recordings to `tools/cut.py`. The tests say if a clip is missing.

The font is Andika, under the licence in `fonts/`.
