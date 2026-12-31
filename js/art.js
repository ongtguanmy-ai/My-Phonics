// The characters and garden are paintings in pictures/. Buttons, letters and flowers are drawn here.
const INK = '#4A3126', SNOW = '#FBFDFC', SHADE = '#D3D3E8', BERRY = '#C92F54', GOLD = '#F6B32E', GRASS = '#6DAA3B', LEAF = '#3F7A34', TEAL = '#1D6F78';
const line = (w = 4.5) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const p = (d, fill = 'none', extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const c = (x, y, r, fill = 'none', extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const e = (x, y, rx, ry, fill = 'none', extra = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const bare = 'stroke="none"';

// Word pictures are paintings in pictures/words. Numbers are drawn, 120 by 120, because the painter miscounts.
const DRAWN = {
  three: `<text x="60" y="78" text-anchor="middle" font-size="92" font-weight="700" fill="${BERRY}" stroke-width="10" paint-order="stroke">3</text>` + c(30, 100, 9, GOLD) + c(60, 100, 9, GOLD) + c(90, 100, 9, GOLD),
  six: `<text x="60" y="72" text-anchor="middle" font-size="84" font-weight="700" fill="${TEAL}" stroke-width="10" paint-order="stroke">6</text>` + [36, 60, 84].map((x) => c(x, 86, 7, GOLD) + c(x, 106, 7, GOLD)).join(''),
};
export const picture = (id) => `<svg class="pic" viewBox="0 0 120 120" aria-hidden="true">${DRAWN[id] ? `<g ${line()}>${DRAWN[id]}</g>` : `<image href="pictures/words/${id}.webp" width="120" height="120"/>`}</svg>`;

const flower = (x, y, r = 9, petal = BERRY) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<circle cx="0" cy="${-r}" r="${r * .72}" fill="${petal}" transform="rotate(${a})"/>`).join('')}<circle r="${r * .6}" fill="${GOLD}"/></g>`;
export { flower };

// Things Pip can wear, and where each sits on her: [x, y, width, height]. The numbers come from tools/wear.py.
// The order is the order they go on.
const ON_PIP = {
  boots: [126, 735, 628, 278],
  blanket: [93, 330, 686, 395],
  scarf: [480, 472, 272, 330],
  hat: [530, -105, 309, 315],
  crown: [504, 52, 323, 143],
};
export const wearable = (id) => `<svg class="pic" viewBox="0 0 120 120" aria-hidden="true"><image href="pictures/wear/${id}.webp" width="120" height="120"/></svg>`;

// A painted character. The talking mouth is laid over the first picture and shown while the voice is on.
// lids: where to draw closed eyes for a blink, as [x, y, size, fur colour].
const painted = (name, wide, [x, y, w, h], lids, clothes = '', lash = INK) => `<svg class="who ${name}" viewBox="0 0 ${wide} 1000" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
  <ellipse cx="${wide * .5}" cy="955" rx="${wide * .47}" ry="42" fill="#6F6A9C" opacity=".28"/><g class="body">
  <image href="pictures/${name}.webp" width="${wide}" height="1000"/><image class="mouth" href="pictures/${name}-talk.webp" x="${x}" y="${y}" width="${w}" height="${h}"/>
  <g class="lids">${lids.map(([a, b, r, fur]) => e(a, b, r * .95, r, fur) + p(`M${a - r} ${b + r * .3}q${r} ${r * .8} ${r * 2} 0`, 'none', `stroke="${lash}" stroke-width="7" stroke-linecap="round"`)).join('')}</g>${clothes}</g></svg>`;
export const pip = (wear = []) => painted('pip', 874, [603, 342.6, 220.2, 207.3], [[609, 262, 31, '#EFE6DA'], [780, 260, 23, '#EFE6DA']],
  Object.keys(ON_PIP).filter((id) => wear.includes(id)).map((id) => { const [x, y, w, h] = ON_PIP[id]; return `<image href="pictures/wear/on-${id}.webp" x="${x}" y="${y}" width="${w}" height="${h}"/>`; }).join(''));
export const nat = () => painted('nat', 539, [280.2, 409, 190.7, 135.7], [[294, 359, 34, '#C0935F'], [429, 351, 21, '#C0935F']]);
export const tip = () => painted('tip', 961, [132, 298.8, 257.6, 193.2], [[182, 207, 28, '#2B2523'], [345, 221, 30, '#2B2523']], '', '#A8968A');

export const star = () => `<svg class="star" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2z" fill="${GOLD}" ${line(3.5)}/></svg>`;
export const icon = {
  play: `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M20 12l28 18-28 18z" fill="${INK}" ${line(6)}/></svg>`,
  moon: `<svg viewBox="0 0 60 60" aria-hidden="true">${p('M37 9a22 22 0 1 0 14 33A18 18 0 0 1 37 9z', GOLD, line(5))}</svg>`,
  home: `<svg viewBox="0 0 60 60" aria-hidden="true"><g ${line(5)}>${p('M14 30v20h32V30', SNOW)}${p('M8 32L30 12l22 20', BERRY)}${p('M26 50V38h8v12', TEAL)}</g></svg>`,
  book: `<svg viewBox="0 0 60 60" aria-hidden="true"><g ${line(4)}>${p('M10 10h34q6 0 6 6v34H16q-6 0-6-6z', TEAL)}${p('M10 44q0-6 6-6h34', SNOW)}</g><g transform="translate(31 24) scale(.9)">${flower(0, 0, 7, GOLD)}</g></svg>`,
  left: `<svg viewBox="0 0 60 60" aria-hidden="true">${p('M36 14L18 30l18 16', 'none', line(9))}</svg>`,
  right: `<svg viewBox="0 0 60 60" aria-hidden="true">${p('M24 14l18 16-18 16', 'none', line(9))}</svg>`,
  ear: `<svg viewBox="0 0 60 60" aria-hidden="true"><g ${line(5)}>${p('M8 24h10l14-12v36L18 36H8z', GOLD)}${p('M40 22q6 8 0 16M47 15q11 15 0 30')}</g></svg>`,
};

export const sledge = () => `<svg viewBox="0 -44 160 152" aria-hidden="true"><g ${line(6)}>${p('M14 96h118q18 0 18-22', 'none', 'stroke-width="9"')}${p('M38 94V74M112 94V74')}${p('M16 60h116v14H16z', BERRY)}</g><g transform="translate(44 -42) scale(.107)">${nat().replace(/<svg[^>]*>|<\/svg>|<ellipse[^>]*opacity[^>]*>/g, '')}</g></svg>`;

export const backdrop = () => '<div class="backdrop"></div>';

// One letter's bed in the garden: a heap of snow, or grass with the letter growing in it.
const heap = p('M14 96q-6-30 26-36 14-30 46-24 34-14 56 16 38 0 34 44z', SNOW, `stroke="${INK}" stroke-width="5" stroke-linejoin="round"`) + p('M44 78q14-8 28 0M102 64q16-8 30 4', 'none', `stroke="${SHADE}" stroke-width="6" stroke-linecap="round"`);
export const bed = (letter, awake) => `<svg viewBox="0 0 190 150" aria-hidden="true">${awake
  ? p('M8 112q-2-24 34-28 50-14 104 0 38 4 36 28-6 28-88 30-80-2-86-30z', GRASS, line(5)) + p('M30 116l5-12 5 12M70 128l5-12 5 12M112 128l5-12 5 12M150 116l5-12 5 12', 'none', `stroke="${LEAF}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`)
    + `<text x="95" y="108" text-anchor="middle" font-size="${letter.length > 1 ? 92 : 118}" font-weight="700" fill="${SNOW}" ${line(12)} paint-order="stroke">${letter}</text>`
    + flower(24, 98, 9, BERRY) + flower(168, 98, 9, SNOW) + flower(150, 126, 7, BERRY) + flower(42, 124, 7, SNOW)
  : `<g transform="translate(0 38)">${heap}</g>`}</svg>`;

// Any letter not here cannot be taught yet.
// The order and direction a teacher shows for each letter. A single point is a dot to tap.
const LETTER_STROKES = {
  m: ['M78 104L78 230L78 152C88 92 150 92 150 152L150 230L150 152C160 92 222 92 222 152L222 230'],
  a: ['M202 124C178 88 96 98 98 168C100 238 182 236 202 190L202 104L202 230'],
  s: ['M203 128C190 92 108 92 104 134C101 178 206 160 204 201C201 240 112 236 96 204'],
  d: ['M202 124C178 88 96 98 98 168C100 238 182 236 202 190L202 52L202 230'],
  t: ['M146 56L146 192C146 226 172 234 194 218', 'M102 112L192 112'],
  i: ['M150 112L150 230', 'M150 62L150 62'],
  n: ['M102 104L102 230L102 154C118 92 202 90 202 156L202 230'],
  p: ['M104 104L104 294L104 150C122 90 206 98 206 168C206 238 126 244 104 196'],
  g: ['M202 124C178 88 96 98 98 168C100 238 182 236 202 190L202 104L202 236C202 292 132 298 104 270'],
  o: ['M196 124C168 88 96 98 96 168C96 238 204 238 204 168C204 140 200 130 196 124'],
  c: ['M200 128C172 88 98 98 98 168C98 238 172 246 202 208'],
  k: ['M106 52L106 230', 'M194 108L110 176L200 230'],
  u: ['M100 104L100 174C100 246 198 246 198 174L198 104L198 230'],
  b: ['M104 52L104 230L104 150C122 90 206 98 206 168C206 238 126 244 104 196'],
  f: ['M196 72C176 40 138 52 138 96L138 230', 'M98 118L184 118'],
  e: ['M102 164L204 164C204 82 98 82 98 168C98 240 176 250 204 204'],
  l: ['M150 52L150 230'],
  h: ['M102 52L102 230L102 154C118 92 202 90 202 156L202 230'],
  r: ['M114 104L114 230L114 160C124 110 168 94 198 112'],
  j: ['M160 112L160 246C160 292 118 298 98 272', 'M160 62L160 62'],
  v: ['M94 104L150 230L206 104'],
  y: ['M100 104L100 160C100 226 198 226 198 160L198 104L198 236C198 292 128 298 102 270'],
  w: ['M62 104L106 230L150 124L194 230L238 104'],
  z: ['M98 108L202 108L98 228L206 228'],
  x: ['M98 104L202 230', 'M202 104L98 230'],
  q: ['M202 124C178 88 96 98 98 168C100 238 182 236 202 190L202 104L202 290'],
};
// Two letters side by side, for sh, th and the others.
const along = (d, by) => d.replace(/(\d+) (\d+)/g, (_, x, y) => `${+x + by} ${y}`);
export const strokes = (l) => l.length === 1 ? LETTER_STROKES[l] : [...LETTER_STROKES[l[0]].map((d) => along(d, -10)), ...LETTER_STROKES[l[1]].map((d) => along(d, 170))];
