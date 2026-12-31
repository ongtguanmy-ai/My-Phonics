// The screens and games.
import * as A from './audio.js';
import * as V from './visit.js';
import { LETTERS, FIRST_CHECK, PATCH, STARTS, wordsFor, soundsIn, TAKES, STICKERS, SHOP } from './words.js';
import { picture, wearable, pip, nat, tip, star, icon, sledge, backdrop, bed, flower, strokes } from './art.js';
import { recordings, saveRecording, record, canRecord } from './record.js';

const app = document.querySelector('#app');
const $ = (q, el = app) => el.querySelector(q);
const $$ = (q, el = app) => [...el.querySelectorAll(q)];
const { wait } = A;
const KEY = 'snow-garden';

let store = null;
try { store = localStorage; store.getItem(KEY); } catch { store = null; }
const S = V.readState(store?.getItem(KEY) ?? '');
const save = () => { try { store?.setItem(KEY, JSON.stringify(S)); } catch { /* private window: play on without saving */ } };

// ---- speaking ----
// say() plays clips one after another. Anything newer cuts it short.
let talk = 0;
async function say(...clips) {
  const mine = ++talk;
  A.hush();
  for (const c of clips.flat()) {
    if (typeof c === 'function') c();
    else if (typeof c === 'number') await wait(c);
    else await A.play(c);
    if (mine !== talk) return false;
  }
  return true;
}
const quiet = () => { talk++; A.hush(); };
const word = (w) => `word/${w}`;
const tell = (l) => `line/${l}`;
// The take a grown-up chose. 0 is their own recording.
const own = new Set();
const sound = (l) => `sound/${l}${S.takes[l] === 0 ? (own.has(l) ? 'own' : 1) : S.takes[l] ?? 1}`;
const praise = () => tell(['yes', 'thatsit', 'goodlistening'][Math.floor(Math.random() * 3)]);

// Mouths open with the voice, and stay as they are for a moment so they never flicker.
let mouth = 0, since = 0;
(function mouths(now = 0) {
  const open = +(A.level() > .16);
  if (open !== mouth && now - since > 90) { mouth = open; since = now; document.documentElement.style.setProperty('--talk', open); }
  requestAnimationFrame(mouths);
})();

// ---- screens ----
// Leaving a screen ends its game: every wait checks that its screen is still up.
let screenNo = 0;
const GONE = Symbol('left the screen');
function show(html, cls = '') {
  screenNo++;
  quiet();
  app.innerHTML = cls.includes('sheet') || cls.includes('adults') ? `<section class="screen ${cls}">${html}</section>` : `${backdrop()}<section class="screen ${cls}">${html}</section>`;
  return screenNo;
}
const here = (n) => { if (n !== screenNo) throw GONE; };
const button = (cls, label, inside, more = '') => `<button class="${cls}" aria-label="${label}" ${more}>${inside}</button>`;
const bar = () => `<div class="bar">${button('round home', 'Back to the garden', icon.home)}<div class="trail">${S.plan.map((_, i) => `<i class="${i < S.step ? 'done' : ''}"></i>`).join('')}</div>${button('round again', 'Hear it again', icon.ear)}</div>`;
const snowball = (l) => button(`ball ${l.length > 1 ? 'two' : ''}`, l, `<span>${l}</span>`, `data-id="${l}"`);
const choice = (w) => button('choice', w, picture(w), `data-id="${w}"`);

function puffs(el, n = 9) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = el.getBoundingClientRect();
  for (let i = 0; i < n; i++) {
    const d = document.createElement('div'), size = 10 + Math.random() * 18, a = (i / n) * 6.28;
    d.className = 'puff';
    d.style.cssText = `width:${size}px;height:${size}px;left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px`;
    app.append(d);
    d.animate([{ transform: 'translate(-50%,-50%)' }, { transform: `translate(${Math.cos(a) * r.width * .8}px,${Math.sin(a) * r.height * .8 + 50}px) scale(.3)` }], { duration: 600, easing: 'ease-out' }).onfinish = () => d.remove();
  }
}
const glad = () => $$('.who').forEach((w) => { w.classList.remove('glad'); void w.getBoundingClientRect(); w.classList.add('glad'); });

// ---- the garden ----
// The beds are in patches of eight. It opens at the patch where the next sound is waiting.
const PATCHES = Math.ceil(LETTERS.length / PATCH);
const sleepy = () => V.sleepy(S, V.dayOf());
// After her visits for the day the sky dims, Pip shuts her eyes and play turns into a moon.
function doze() {
  $('.garden').classList.add('asleep');
  $('.go').innerHTML = icon.moon;
  $('.go').setAttribute('aria-label', 'Pip is asleep until tomorrow');
}
function garden(fresh = [], at = null, awake = false) {
  const next = LETTERS.findIndex((l) => !S.seen[l]);
  const patch = at ?? Math.floor((fresh.length ? LETTERS.indexOf(fresh[0]) : next < 0 ? LETTERS.length - 1 : next) / PATCH);
  const beds = LETTERS.slice(patch * PATCH, (patch + 1) * PATCH);
  const n = show(`<h1 class="title">The Snow Garden</h1>
    ${button('grown', 'Grown-ups: press and hold', 'Grown-ups: hold')}
    <div class="host"><button aria-label="Pip the unicorn" class="hello">${pip(S.wear)}</button></div>
    <div class="beds">${beds.map((l) => `<button data-l="${l}" class="${fresh.includes(l) ? 'new' : ''}" aria-label="${S.seen[l] ? `The sound ${l}` : 'A bed under the snow'}">${bed(l, !!S.seen[l])}</button>`).join('')}</div>
    <div class="foot"><div class="side">${button('round tally album-b', `Sticker book, ${Object.keys(S.album).length} stickers`, `${icon.book}<b>${Object.keys(S.album).length}</b>`)}</div>
    <div class="mid">${button('round step', 'The patch before', icon.left, patch ? 'data-to="-1"' : 'disabled')}${button('go', 'Play', icon.play)}${button('round step', 'The next patch', icon.right, patch < PATCHES - 1 ? 'data-to="1"' : 'disabled')}</div>
    <div class="side">${button('round tally dress-b', `Dress Pip, ${V.purse(S)} stars`, `${wearable('scarf')}<b>${V.purse(S)}</b>`)}</div></div>`, 'garden');
  if (sleepy() && !awake) doze();
  // Asked again at each tap: the game may have been left open overnight.
  $('.go').onclick = () => { A.unlock(); A.tick(); if (sleepy()) { doze(); say(tell('sleepy')); } else play(); };
  $('.hello').onclick = () => { A.unlock(); A.tick(); if (sleepy()) { doze(); say(tell('sleepy')); } else { glad(); say(word('pip')); } };
  $('.album-b').onclick = () => { A.unlock(); A.tick(); album(); };
  $('.dress-b').onclick = () => { A.unlock(); A.tick(); wardrobe(); };
  $$('.beds button').forEach((b) => b.onclick = () => {
    A.unlock();
    if (S.seen[b.dataset.l]) { A.tick(); say(sound(b.dataset.l)); } else { A.soft(); puffs(b, 6); }
  });
  $$('.step').forEach((b) => b.onclick = () => { A.unlock(); A.tick(); garden([], patch + +b.dataset.to); });
  holdFor($('.grown'), adults);
  return n;
}

function holdFor(b, then) {
  let t;
  const off = () => { clearTimeout(t); b.classList.remove('held'); };
  const on = () => { off(); b.classList.add('held'); t = setTimeout(then, 1200); };
  b.onpointerdown = on;
  b.onpointerup = b.onpointerleave = b.onpointercancel = b.onkeyup = b.onblur = off;
  b.onkeydown = (ev) => { if (!ev.repeat && (ev.key === 'Enter' || ev.key === ' ')) on(); };
  b.oncontextmenu = (ev) => ev.preventDefault();
}

// ---- a visit ----
let greeted = false;
async function play() {
  const first = S.visit === 0;
  V.startVisit(S);
  save();
  A.preload([...LETTERS.map(sound), ...['yes', 'thatsit', 'goodlistening', 'again', 'learn', 'two', 'rub', 'yousay', 'sleepy'].map(tell)]);
  for (const w of new Set(JSON.stringify(S.plan).match(/\w+/g))) if (STICKERS.includes(w)) {
    const file = picture(w).match(/href="([^"]+)"/)?.[1]; // numbers have none
    if (file) new Image().src = file;
  }
  try {
    if (!greeted) {
      greeted = true;
      const n = screenNo;
      $('.go').disabled = true;
      glad();
      // A tap on Pip or the garden cuts the hello short, and play carries on.
      await say(tell(first ? 'welcome' : 'back'), 150);
      here(n);
    }
    while (S.plan) {
      const t = S.plan[S.step];
      const sticker = await GAMES[t.type](t);
      if (t.type === 'check') continue;
      if (t.type === 'sticker') { await finish(sticker); return; }
      S.step++;
      save();
    }
  } catch (err) { if (err !== GONE) throw err; }
}

function wire(prompt) {
  $('.home').onclick = () => { A.tick(); garden(); };
  $('.again').onclick = () => { A.tick(); prompt(); };
  $$('.face').forEach((f) => { f.onclick = () => { A.tick(); prompt(); }; });
}

// One question. Resolves true if she was right first time. Never says "wrong":
// it plays what she tapped, then the question again, and after two misses shows her the answer.
function ask(n, { els, right, prompt, onTap = () => [], onRight }) {
  return new Promise((resolve, reject) => {
    let misses = 0, done = false, idle;
    const nudge = () => { clearTimeout(idle); idle = setTimeout(() => { if (n === screenNo && !done) { prompt(); nudge(); } }, 14000); };
    const left = setInterval(() => { if (n !== screenNo) { clearInterval(left); clearTimeout(idle); reject(GONE); } }, 250);
    nudge();
    for (const el of els) el.onclick = async () => {
      if (done) return;
      A.unlock();
      if (el.dataset.id === right) {
        done = true;
        clearTimeout(idle);
        A.chime();
        els.forEach((x) => x.classList.remove('help', 'dim', 'named'));
        glad();
        await onRight(el);
        clearInterval(left);
        if (n === screenNo) resolve(misses === 0); else reject(GONE);
        return;
      }
      misses++;
      A.soft();
      el.classList.remove('no'); void el.offsetWidth; el.classList.add('no');
      if (misses >= 2) els.forEach((x) => x.classList.add(x.dataset.id === right ? 'help' : 'dim'));
      nudge();
      if (await say(...onTap(el.dataset.id), 250, tell('again'), 150)) prompt();
    };
  });
}
const names = (els) => els.flatMap((el) => [() => { el.classList.remove('named'); void el.offsetWidth; el.classList.add('named'); }, word(el.dataset.id), 220]);

const GAMES = {
  // Which of the sounds does she know already? Every answer gets a thank you.
  async check() {
    const right = [];
    let misses = 0, first = true;
    const queue = V.shuffle(FIRST_CHECK).map((l) => [l, 1]);
    while (queue.length && misses < 3) {
      const [l, go] = queue.shift();
      const n = show(`${bar()}<div class="top"><button class="face" aria-label="Pip">${pip(S.wear)}</button></div><div class="row">${V.popRound(l, FIRST_CHECK, Math.random).from.map(snowball).join('')}</div>`, 'game');
      const intro = first ? [tell('check'), 200] : [];
      first = false;
      const prompt = (lead = []) => say(...lead, sound(l), 700, sound(l));
      wire(() => prompt());
      prompt(intro);
      const hit = await new Promise((resolve, reject) => {
        const left = setInterval(() => { if (n !== screenNo) { clearInterval(left); reject(GONE); } }, 250);
        $$('.ball').forEach((b) => b.onclick = () => { clearInterval(left); $$('.ball').forEach((x) => x.onclick = null); A.pop(); puffs(b); b.classList.add('burst'); resolve(b.dataset.id === l); });
      });
      if (!hit) misses++;
      else if (go === 1) queue.push([l, 2]);
      else right.push(l);
      await say(tell(queue.length && misses < 3 ? 'another' : 'thanks'), 200);
      here(n);
    }
    V.finishCheck(S, right);
    save();
  },

  // Hear the sound, melt the snow off the letter, say it.
  async meet({ id }) {
    const w = wordsFor(id)[0], parts = strokes(id), wide = id.length > 1 ? 460 : 300;
    const n = show(`${bar()}<div class="field"><svg class="patch" style="aspect-ratio:${wide}/300" viewBox="0 20 ${wide} 300" role="img" aria-label="The letter ${id} under the snow">
      <path class="drift" transform="scale(${wide / 300} 1)" vector-effect="non-scaling-stroke" style="fill:var(--snow)" d="M18 296q-22-60 6-104-16-60 26-90 8-66 76-62 62-24 104 14 58 12 52 74 26 52 4 96 14 60-34 74-120 22-234-2z"/>
      ${parts.map((d) => `<path class="dent" d="${d}"/>`).join('')}${parts.map((d) => `<path class="edge" d="${d}"/>`).join('')}${parts.map((d) => `<path class="turf" d="${d}"/>`).join('')}<g class="buds"></g><circle class="guide wait" r="17"/></svg>
      <button class="helper face" aria-label="Pip">${pip(S.wear)}</button></div>`, 'game melt');
    const prompt = () => say(sound(id), 500, sound(id));
    wire(prompt);
    const heard = say(tell('learn'), 200, sound(id), 600, ...id.length > 1 ? [tell('two'), 250] : [], sound(id), 400, tell('rub'));
    await melt(n, id);
    await Promise.race([heard, wait(0)]);
    $('.patch').classList.add('done');
    A.chime(); glad();
    await say(300, sound(id), 500); here(n);
    $('.helper').innerHTML = picture(w);
    await say(sound(id), 350, word(w), 500, tell('yousay')); here(n);
    await wait(2600); here(n); // her turn to say it
    await say(sound(id), 350, praise(), 200); here(n);
    S.seen[id] ??= { box: 1, last: S.visit };
    save();
  },

  async feed({ rounds }) {
    let asked = '';
    for (const r of rounds) {
      const line = STARTS[r.say] ? 'feed' : 'ends', intro = line === asked ? [] : [tell(line), 200];
      asked = line;
      const n = show(`${bar()}<div class="top"><button class="face" aria-label="Nat the bunny">${nat()}</button></div><div class="row">${r.from.map(choice).join('')}</div>`, 'game');
      const els = $$('.choice');
      const prompt = (lead = []) => say(...lead, sound(r.say), 450, sound(r.say), 400, ...names(els), 150, sound(r.say));
      wire(() => prompt());
      prompt(intro);
      const right = await ask(n, { els, right: r.id, prompt: () => say(sound(r.say), 500, sound(r.say)), onTap: (id) => [word(id)], onRight: async (el) => {
        const a = el.getBoundingClientRect(), b = $('.nat .mouth').getBoundingClientRect();
        el.style.setProperty('--dx', `${b.x + b.width / 2 - a.x - a.width / 2}px`);
        el.style.setProperty('--dy', `${b.y + 30 - a.y - a.height / 2}px`);
        el.classList.add('eaten');
        setTimeout(A.munch, 480);
        await say(650, sound(r.say), 250, word(r.id), 250, praise(), 200);
      } });
      V.mark(S, r.say, right);
      save();
    }
  },

  async pop({ rounds }) {
    let intro = [tell('catch'), 200];
    for (const r of rounds) {
      const n = show(`${bar()}<div class="top"><button class="face" aria-label="Pip">${pip(S.wear)}</button></div><div class="row">${r.from.map(snowball).join('')}</div>`, 'game');
      const prompt = (lead = []) => say(...lead, sound(r.id), 700, sound(r.id));
      wire(() => prompt());
      prompt(intro);
      intro = [];
      const right = await ask(n, { els: $$('.ball'), right: r.id, prompt, onTap: (id) => [sound(id)], onRight: async (el) => {
        A.pop(); puffs(el, 12); el.classList.add('burst');
        await say(300, sound(r.id), 250, praise(), 200);
      } });
      V.mark(S, r.id, right);
      save();
    }
  },

  // Tip says a word in pieces. No letters on show.
  async ear({ rounds }) {
    let intro = [tell('ear'), 300];
    for (const r of rounds) {
      const n = show(`${bar()}<div class="top"><button class="face" aria-label="Tip the puppy">${tip()}</button><div class="prints">${soundsIn(r.id).map(() => '<i></i>').join('')}</div></div><div class="row">${r.from.map(choice).join('')}</div>`, 'game');
      const els = $$('.choice'), dots = $$('.prints i');
      const light = (k) => () => dots.forEach((d, i) => d.classList.toggle('on', i === k));
      const slowly = () => soundsIn(r.id).flatMap((l, k) => [light(k), sound(l), 260]).concat(light(-1));
      const prompt = () => say(...slowly());
      wire(prompt);
      say(...names(els), 200, ...intro, ...slowly(), 700, ...slowly());
      intro = [];
      await ask(n, { els, right: r.id, prompt, onTap: (id) => [word(id)], onRight: async (el) => {
        light(-1)(); el.classList.add('yes');
        await say(300, ...slowly(), 100, word(r.id), 250, tell('workedout'), 200);
      } });
    }
  },

  async rhyme({ rounds }) {
    let first = true;
    for (const r of rounds) {
      const n = show(`${bar()}<div class="top"><button class="face" aria-label="Pip">${pip(S.wear)}</button><button class="board" aria-label="${r.say}">${picture(r.say)}</button></div><div class="row">${r.from.map(choice).join('')}</div>`, 'game');
      const els = $$('.choice');
      const prompt = () => say(tell('rhyme'), 100, word(r.say));
      wire(prompt);
      $('.board').onclick = () => { A.tick(); say(word(r.say)); };
      say(first ? 200 : 0, tell('rhyme'), 100, word(r.say), 500, ...names(els), 200, word(r.say));
      first = false;
      await ask(n, { els, right: r.id, prompt, onTap: (id) => [word(r.say), 100, word(id)], onRight: async (el) => {
        el.classList.add('yes');
        await say(300, word(r.say), 80, word(r.id), 300, praise(), 200);
      } });
    }
  },

  // She hears a word, then taps its sounds in order. A little help comes after a miss.
  async build({ rounds }) {
    let intro = [tell('build'), 300];
    for (const r of rounds) {
      const parts = soundsIn(r.id);
      const n = show(`${bar()}<div class="top"><button class="board" aria-label="${r.id}">${picture(r.id)}</button><div class="gaps">${parts.map(() => '<i></i>').join('')}</div></div><div class="row tiles">${r.from.map(snowball).join('')}</div>`, 'game building');
      const gaps = $$('.gaps i');
      let at = 0;
      const light = (k) => () => gaps.forEach((g, i) => g.classList.toggle('on', i === k));
      const slowly = () => parts.flatMap((l, k) => [light(k), sound(l), 220]).concat(() => light(at)());
      const help = () => say(word(r.id), 400, ...slowly());
      wire(help);
      $('.board').onclick = () => { A.tick(); say(word(r.id)); };
      light(0)();
      say(...intro, word(r.id), 700, word(r.id));
      intro = [];
      for (; at < parts.length; at++) {
        const l = parts[at];
        light(at)();
        await ask(n, { els: $$('.ball:not(.used)'), right: l, prompt: help, onTap: (id) => [sound(id)], onRight: async (el) => {
          gaps[at].textContent = l;
          gaps[at].classList.add('full');
          // A sound that comes again later in the word keeps its snowball.
          if (!parts.slice(at + 1).includes(l)) el.classList.add('used');
          await say(sound(l), 120);
        } });
      }
      light(-1)();
      puffs($('.gaps'), 14); glad();
      await say(200, ...parts.flatMap((l, k) => [light(k), sound(l), 60]), light(-1), word(r.id), 250, tell('built'), 200);
      here(n);
    }
  },

  // Push the sledge past the letters, then find the word they made.
  async push({ rounds }) {
    let intro = [tell('push'), 200];
    for (const r of rounds) {
      const parts = soundsIn(r.id);
      const n = show(`${bar()}<div class="top"><div class="run" style="--n:${parts.length}">${parts.map((l) => `<span>${l}</span>`).join('')}<div class="track"><div class="sled wait" role="slider" tabindex="0" aria-label="Sledge" aria-valuemin="0" aria-valuemax="${parts.length}" aria-valuenow="0">${sledge()}</div></div></div></div><div class="row later">${r.from.map(choice).join('')}</div>`, 'game pushing');
      const letters = $$('.run span');
      const all = () => soundsIn(r.id).flatMap((l, k) => [() => letters.forEach((s, i) => s.classList.toggle('on', i === k)), sound(l), 60]).concat(() => letters.forEach((s) => s.classList.add('on')));
      wire(() => say(...all()));
      letters.forEach((s, k) => { s.onclick = () => { A.tick(); say(sound(parts[k])); }; });
      say(...intro);
      intro = [];
      await slide(n, parts, letters);
      const els = $$('.choice');
      $('.row').classList.remove('later');
      say(150, ...all(), 200, tell('make'), 200, ...names(els));
      await ask(n, { els, right: r.id, prompt: () => say(...all()), onTap: (id) => [word(id)], onRight: async (el) => {
        el.classList.add('yes');
        await say(300, ...all(), word(r.id), 250, tell('workedout'), 200);
      } });
    }
  },

  async sticker({ from }) {
    const n = show(`${bar()}<div class="top"><button class="face" aria-label="Pip">${pip(S.wear)}</button></div><div class="row">${from.map(choice).join('')}</div>`, 'game');
    const prompt = () => say(tell('sticker'));
    wire(prompt);
    prompt();
    return new Promise((resolve, reject) => {
      const left = setInterval(() => { if (n !== screenNo) { clearInterval(left); reject(GONE); } }, 250);
      $$('.choice').forEach((b) => b.onclick = async () => {
        clearInterval(left);
        $$('.choice').forEach((x) => { x.onclick = null; if (x !== b) x.classList.add('dim'); });
        A.chime(); b.classList.add('yes'); glad();
        await say(200, word(b.dataset.id), 150, tell('lovely'), 200);
        if (n === screenNo) resolve(b.dataset.id); else reject(GONE);
      });
    });
  },
};

async function finish(sticker) {
  const fresh = S.plan.filter((t) => t.type === 'meet').map((t) => t.id);
  V.finishVisit(S, sticker);
  save();
  const n = garden(fresh, null, true);
  app.firstElementChild.nextElementSibling.insertAdjacentHTML('beforeend', `<div class="prize">${star().repeat(V.STARS_PER_VISIT)}</div>`);
  A.fanfare(); glad();
  await say(900, ...fresh.length ? [tell('bloom'), 200, ...fresh.flatMap((l) => [sound(l), 350])] : [tell('goodlistening'), 200], ...sleepy() ? [() => { $('.prize')?.remove(); doze(); }, 300, tell('sleepy')] : [tell('bye')]);
  if (n !== screenNo) return;
  $('.prize')?.remove();
  if (sleepy()) doze(); // she tapped something and cut the goodnight short
}

// Follows her finger along each stroke, in the order and direction a teacher shows.
function melt(n, id) {
  return new Promise((resolve, reject) => {
    const svg = $('.patch'), guide = $('.guide'), buds = $('.buds');
    const parts = $$('.turf').map((turf, i) => {
      const len = turf.getTotalLength(), edge = $$('.edge')[i];
      for (const x of [turf, edge]) { x.style.strokeDasharray = `${len} ${len + 60}`; x.style.strokeDashoffset = len; x.style.visibility = 'hidden'; }
      const pts = len < 2 ? [turf.getPointAtLength(0)] : Array.from({ length: Math.ceil(len / 6) + 1 }, (_, k) => turf.getPointAtLength(Math.min(len, k * 6)));
      return { turf, edge, len, pts };
    });
    let part = 0, at = 0, down = false, bloomed = 0;
    const left = setInterval(() => { if (n !== screenNo) { clearInterval(left); reject(GONE); } }, 250);
    const place = () => { const q = parts[part].pts[at]; guide.setAttribute('cx', q.x); guide.setAttribute('cy', q.y); };
    const bud = (q) => { buds.insertAdjacentHTML('beforeend', `<g transform="translate(${q.x} ${q.y})"><g class="bud">${flower(0, 0, 8, bloomed % 2 ? '#FBFDFC' : '#C92F54')}</g></g>`); A.grow(bloomed++); };
    place();
    const move = (ev) => {
      if (!down) return;
      const q = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(svg.getScreenCTM().inverse());
      const now = parts[part], near = (k) => Math.hypot(now.pts[k].x - q.x, now.pts[k].y - q.y);
      const was = at;
      // Only looks a little way ahead, so she cannot skip a corner, but small wobbles are fine.
      let best = -1;
      for (let k = at; k <= Math.min(at + 9, now.pts.length - 1); k++) if (near(k) < 40 && (best < 0 || near(k) <= near(best) + 1)) best = k;
      if (best < 0) return;
      // Close to the end is the end: she should not have to hit the last dot exactly.
      at = best >= now.pts.length - 4 ? now.pts.length - 1 : best;
      if (at === was && now.pts.length > 1) return;
      guide.classList.remove('wait');
      for (const x of [now.turf, now.edge]) { x.style.visibility = 'visible'; x.style.strokeDashoffset = now.len - Math.min(now.len, at * 6); }
      for (let k = was + 1; k <= at; k++) if (k % 8 === 4) bud(now.pts[k]);
      place();
      if (at < now.pts.length - 1) return;
      if (now.pts.length === 1) bud(now.pts[0]);
      part++; at = 0;
      if (part < parts.length) { place(); guide.classList.add('wait'); down = false; return; }
      clearInterval(left);
      guide.remove();
      svg.onpointerdown = svg.onpointermove = null;
      resolve();
    };
    svg.onpointerdown = (ev) => { A.unlock(); down = true; try { svg.setPointerCapture(ev.pointerId); } catch { /* fine without */ } if (part === 0 && at === 0) A.tick(); move(ev); };
    svg.onpointermove = (ev) => (ev.getCoalescedEvents?.().length ? ev.getCoalescedEvents() : [ev]).forEach((x) => svg.onpointermove && move(x));
    svg.onpointerup = svg.onpointercancel = () => { down = false; if (guide.isConnected) guide.classList.add('wait'); };
  });
}

function slide(n, parts, letters) {
  const many = parts.length;
  return new Promise((resolve, reject) => {
    const sled = $('.sled'), track = $('.track'), run = $('.run');
    let from = null, x = 0, passed = 0;
    const left = setInterval(() => { if (n !== screenNo) { clearInterval(left); reject(GONE); } }, 250);
    const set = (to) => {
      const end = track.clientWidth - sled.clientWidth;
      // One letter at a time: a fast swipe still visits each sound.
      const stop = passed < many - 1 ? (track.clientWidth / many) * (passed + 1) : end;
      x = Math.max(0, Math.min(to, stop, end));
      sled.style.left = `${x}px`;
      const nose = x + sled.clientWidth;
      if (passed < many && nose >= track.clientWidth * (passed ? (passed + .5) / many : .12) && (passed > 0 || x > 6)) {
        letters[passed].classList.add('on');
        say(sound(parts[passed]));
        passed++;
        sled.setAttribute('aria-valuenow', passed);
      }
      if (passed === many && x >= end - 8) {
        clearInterval(left);
        run.onpointerdown = run.onpointermove = sled.onkeydown = null;
        setTimeout(resolve, 650);
      }
    };
    run.onpointerdown = (ev) => {
      if (!ev.target.closest('.track')) return;
      A.unlock(); A.tick();
      sled.classList.remove('wait');
      from = ev.clientX - x;
      try { run.setPointerCapture(ev.pointerId); } catch { /* fine without */ }
      if (!ev.target.closest('.sled')) set(ev.clientX - track.getBoundingClientRect().left - sled.clientWidth / 2);
      from = ev.clientX - x;
    };
    run.onpointermove = (ev) => { if (from !== null) set(ev.clientX - from); };
    run.onpointerup = run.onpointercancel = () => { from = null; if (passed < many) sled.classList.add('wait'); };
    sled.onkeydown = (ev) => { if (ev.key === 'ArrowRight') { sled.classList.remove('wait'); set(x + 60); } };
  });
}

// ---- sticker book and dressing up ----
function album() {
  show(`<div class="bar">${button('round home', 'Back to the garden', icon.home)}</div><div class="album">${STICKERS.map((w) => button(`slot ${S.album[w] ? 'got' : ''}`, S.album[w] ? w : 'A sticker to find', picture(w), `data-id="${w}"`)).join('')}</div>`, 'sheet');
  $('.home').onclick = () => { A.tick(); garden(); };
  $$('.slot').forEach((b) => b.onclick = () => { if (S.album[b.dataset.id]) { A.tick(); say(word(b.dataset.id)); } else A.soft(); });
}

function wardrobe(quietly) {
  show(`<div class="bar">${button('round home', 'Back to the garden', icon.home)}<div class="purse" aria-label="${V.purse(S)} stars">${star()}${V.purse(S)}</div></div>
    <button class="host" aria-label="Pip">${pip(S.wear)}</button>
    <div class="pegs">${SHOP.map((x) => button(`peg ${S.wear.includes(x.id) ? 'on' : ''}`, `${x.name}${S.owned.includes(x.id) ? '' : `, ${x.cost} stars`}`, `${wearable(x.id)}<span class="price">${S.owned.includes(x.id) ? '' : star().repeat(x.cost)}</span>`, `data-id="${x.id}"`)).join('')}</div>`, 'sheet wardrobe');
  $('.home').onclick = () => { A.tick(); garden(); };
  $('.host').onclick = () => { A.tick(); glad(); say(tell('wear')); };
  if (!quietly) say(tell('wear'));
  $$('.peg').forEach((b) => b.onclick = () => {
    const did = V.tapItem(S, b.dataset.id);
    save();
    if (did === 'short') { A.soft(); b.animate([{ transform: 'none' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], 260); say(tell('more')); return; }
    wardrobe(true);
    if (did === 'off') A.soft(); else { A.chime(); glad(); }
    if (did === 'bought') say(150, tell('lovely'));
  });
}

// ---- grown-ups ----
const LISTEN = {
  m: 'A long hum, lips together. Not "muh".', d: 'Very short. A tiny voice is normal, but not a long "duh".',
  s: 'A long, steady hiss. Not "suh".', a: 'Short, as in ant. Not "ay" and not "ah".', t: 'A quick, whispered tap. No voice, so not "tuh".',
  p: 'A small, whispered puff. No voice, so not "puh". Check this one most carefully.', i: 'Short, as in igloo. Not "eye".', n: 'A long "nnn". Not "nuh".',
  g: 'Very short, as in goat. A tiny voice is normal, but not a long "guh".', o: 'Short, as in octopus. Not "oh".', c: 'A quick, whispered click. No voice, so not "cuh".',
  k: 'The same sound as c.', u: 'Short, as in umbrella. Not "you".', b: 'Very short. A tiny voice is normal, but not a long "buh".',
  f: 'A long, soft blow. No voice, so not "fuh".', e: 'Short, as in egg. Not "ee".', l: 'A long "lll", tongue up. Not "luh".',
  h: 'Just a breath out. No voice, so not "huh".', r: 'A long "rrr". Not "ruh".', j: 'Short, as in jam. Not a long "juh".',
  v: 'A long buzz on the lip. Not "vuh".', y: 'Very quick, as in yoyo. Hard to say with no "uh" at all.', w: 'Very quick, lips round, as in web.',
  z: 'A long buzz, like a bee. Not "zuh".', x: 'The end of fox: a quick "ks". Not "ex".', sh: 'A long "shhh". No voice.',
  th: 'A soft blow with the tongue out, as in thumb. It should not sound like f.', ch: 'Short, like a sneeze, as in chick. No voice, so not "chuh".',
  qu: 'A quick "kw", as in queen.', ng: 'The end of ring, humming through the nose. No hard g.', nk: 'The end of sink: "ng" then a quick k.',
};
function status(l) {
  const r = S.seen[l];
  if (!r) return 'Not met yet';
  if (r.missed) return 'Needs work. It comes back next visit';
  return r.box >= V.KNOWN ? 'Knows it' : r.box === 2 ? 'Nearly there' : 'Learning';
}
function adults() {
  const words = Object.keys(S.album).length;
  show(`<div class="head"><h1>For grown-ups</h1><button class="btn main back">Back to the garden</button></div>
    <h2>Visits today</h2>
    <p>${V.visitsOn(S, V.dayOf())} finished today. After ${V.VISITS_A_DAY} in a day Pip falls asleep until tomorrow, which keeps new sounds to a few at a time. Dressing up, stickers and tapping the garden still work.</p>
    <p><button class="btn more" ${sleepy() ? '' : 'disabled'}>${sleepy() ? 'Allow one more visit today' : 'Pip is awake, so she can play now'}</button></p>
    <h2>How she is doing</h2>
    <p>${S.visit ? `${S.plan ? S.visit - 1 : S.visit} finished visit${(S.plan ? S.visit - 1 : S.visit) === 1 ? '' : 's'}, ${S.stars} stars earned, ${words} different sticker${words === 1 ? '' : 's'}.` : 'No visits yet.'} "Knows it" means right first time on two later visits, or one after passing the first check.</p>
    <ul class="doing">${LETTERS.map((l) => `<li><b>${l}</b> <span>${status(l)}</span></li>`).join('')}</ul>
    <h2>Check the letter sounds</h2>
    <p>These voices are computer-made, so please listen to all of them before she plays. The gold button is the one the game uses. Tap a take to hear it and choose it${canRecord() ? ', or record your own voice' : ''}.</p>
    ${LETTERS.map((l) => `<div class="voice" data-l="${l}"><b>${l}</b><div>${Array.from({ length: TAKES }, (_, i) => `<button class="btn take" data-n="${i + 1}">Take ${i + 1}</button>`).join('')}<button class="btn take mine" data-n="0" ${own.has(l) ? '' : 'hidden'}>My voice</button>${canRecord() ? '<button class="btn rec">Record mine</button>' : ''}</div><small>${LISTEN[l]}</small></div>`).join('')}
    <p class="note" role="status">${canRecord() ? '' : 'Recording your own voice needs the microphone, which is not available where this copy is running.'}</p>
    <h2>Start again</h2>
    <p>Run the listening check again on the first eight sounds. She keeps what she knows of the later ones, and her stars, stickers and clothes.</p>
    <p><button class="btn recheck">Check her sounds again</button></p>
    <p>Wipe everything on this device, including stars and stickers. This cannot be undone.</p>
    <p><button class="btn wipe">Wipe everything</button></p>`, 'adults');
  const paint = () => $$('.voice').forEach((v) => $$('.take', v).forEach((b) => b.setAttribute('aria-pressed', String(sound(v.dataset.l) === `sound/${v.dataset.l}${b.dataset.n === '0' ? 'own' : b.dataset.n}`))));
  paint();
  $('.back').onclick = () => garden();
  $$('.take').forEach((b) => b.onclick = () => { A.unlock(); const l = b.closest('.voice').dataset.l; S.takes[l] = +b.dataset.n; save(); paint(); say(sound(l)); });
  $$('.rec').forEach((b) => b.onclick = () => recordOwn(b, paint));
  $('.more').onclick = (ev) => { V.oneMore(S, V.dayOf()); save(); ev.target.textContent = 'Done. She can play one more visit'; ev.target.disabled = true; };
  $('.recheck').onclick = (ev) => { S.checked = false; for (const l of FIRST_CHECK) delete S.seen[l]; S.plan = null; S.step = 0; save(); ev.target.textContent = 'Done. The next visit starts with the check'; ev.target.disabled = true; };
  $('.wipe').onclick = (ev) => {
    if (!ev.target.dataset.sure) { ev.target.dataset.sure = 1; ev.target.textContent = 'Tap again to wipe everything'; return; }
    Object.assign(S, V.newState(), { takes: S.takes });
    save(); garden();
  };
}

let stopTake = null;
async function recordOwn(b, paint) {
  if (stopTake) { stopTake(); return; }
  const l = b.closest('.voice').dataset.l, note = $('.note');
  A.unlock(); quiet(); A.micOn(true);
  note.textContent = '';
  try {
    const take = await record();
    stopTake = take.stop;
    b.classList.add('live'); b.textContent = 'Stop';
    const blob = await take.done;
    A.micOn(false);
    await A.replace(`sound/${l}own`, blob);
    own.add(l);
    S.takes[l] = 0;
    save();
    if (!await saveRecording(l, blob)) note.textContent = 'This works now, but the device would not store it. It will be gone when the game closes.';
    if (!b.isConnected) return;
    $('.mine', b.closest('.voice')).hidden = false;
    paint();
    say(sound(l));
  } catch {
    if (note.isConnected) note.textContent = 'The microphone did not start. Allow it for this page in the browser settings, then try again.';
  } finally {
    stopTake = null; A.micOn(false);
    b.classList.remove('live'); b.textContent = 'Record mine';
  }
}

// ---- start ----
document.addEventListener('contextmenu', (ev) => ev.preventDefault());
document.addEventListener('visibilitychange', () => { if (document.hidden) quiet(); else if ($('.asleep') && !sleepy()) garden(); });
recordings().then(async (all) => {
  for (const [l, blob] of all) { own.add(l); ownBlobs.set(l, blob); }
});
// Recordings can only be decoded after the first tap has woken the sound up.
const ownBlobs = new Map();
addEventListener('pointerdown', () => { A.unlock(); for (const [l, blob] of ownBlobs) A.replace(`sound/${l}own`, blob).catch(() => own.delete(l)); ownBlobs.clear(); }, { once: true, capture: true });
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => { /* still plays online */ });
// Fetched early so nobody pops in late.
['pip-talk', 'nat', 'nat-talk', 'tip', 'tip-talk'].forEach((x) => { new Image().src = `pictures/${x}.webp`; });
garden();
