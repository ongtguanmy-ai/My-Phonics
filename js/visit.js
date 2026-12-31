// Decides what each visit contains. No page code in here, so it can be tested alone.
import { LETTERS, STARTS, wordsFor, soundsIn, close, TOO_ALIKE, BLENDS, LONG_FROM, RHYMES, STICKERS, SHOP, ON_HEAD, TAKES } from './words.js';

const GAP = [0, 1, 3, 7, 15]; // visits to wait before a sound in box 1..5 comes back
export const KNOWN = 3; // from this box on, a grown-up sees "knows it"
export const STARS_PER_VISIT = 3;
export const VISITS_A_DAY = 2; // then Pip gets sleepy, so new sounds do not pile up

export const newState = () => ({ v: 1, visit: 0, checked: false, seen: {}, stars: 0, spent: 0, owned: [], wear: [], album: {}, takes: {}, plan: null, step: 0, day: '', today: 0, limit: VISITS_A_DAY });
export const purse = (s) => s.stars - s.spent;

const count = (n, lo, hi) => Number.isInteger(n) && n >= lo && n <= hi;

// Anything odd in the saved data is dropped, so it can never break the game.
export function readState(text) {
  const clean = newState();
  let s;
  try { s = JSON.parse(text); } catch { return clean; }
  if (!s || s.v !== 1 || !count(s.visit, 0, 1e6)) return clean;
  clean.visit = s.visit;
  clean.checked = s.checked === true;
  for (const l of LETTERS) {
    const r = s.seen?.[l];
    if (r && count(r.box, 1, 5) && count(r.last, 0, s.visit)) clean.seen[l] = { box: r.box, last: r.last, ...(r.missed && { missed: true }) };
    if (count(s.takes?.[l], 0, TAKES)) clean.takes[l] = s.takes[l];
  }
  if (count(s.stars, 0, 1e6)) clean.stars = s.stars;
  if (count(s.spent, 0, clean.stars)) clean.spent = s.spent;
  if (Array.isArray(s.owned)) clean.owned = SHOP.map((x) => x.id).filter((id) => s.owned.includes(id));
  if (Array.isArray(s.wear)) clean.wear = clean.owned.filter((id) => s.wear.includes(id));
  for (const w of STICKERS) if (count(s.album?.[w], 1, 1e5)) clean.album[w] = s.album[w];
  if (typeof s.day === 'string' && count(s.today, 0, 1e4) && count(s.limit, VISITS_A_DAY, 1e4)) { clean.day = s.day; clean.today = s.today; clean.limit = s.limit; }
  if (Array.isArray(s.plan) && count(s.step, 0, s.plan.length - 1) && s.plan.every(goodStep)) { clean.plan = s.plan; clean.step = s.step; }
  return clean;
}

const isLetter = (l) => LETTERS.includes(l);
const isPic = (w) => STICKERS.includes(w);
function goodRound(r, ok) { return r && ok(r.id) && Array.isArray(r.from) && r.from.length > 1 && r.from.every(ok); }
export function goodStep(t) {
  if (!t) return false;
  if (t.type === 'check') return true;
  if (t.type === 'meet') return isLetter(t.id);
  if (!Array.isArray(t.rounds) || !t.rounds.length) return t.type === 'sticker' && Array.isArray(t.from) && t.from.every(isPic);
  if (t.type === 'pop') return t.rounds.every((r) => goodRound(r, isLetter));
  if (t.type === 'feed') return t.rounds.every((r) => isLetter(r.say) && goodRound(r, isPic) && wordsFor(r.say).includes(r.id));
  if (t.type === 'ear' || t.type === 'push') return t.rounds.every((r) => goodRound(r, isPic) && BLENDS.includes(r.id));
  if (t.type === 'build') return t.rounds.every((r) => BLENDS.includes(r.id) && Array.isArray(r.from) && r.from.every(isLetter) && soundsIn(r.id).every((l) => r.from.includes(l)));
  if (t.type === 'rhyme') return t.rounds.every((r) => isPic(r.say) && goodRound(r, isPic));
  return false;
}

export function shuffle(list, rnd = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const alike = (a, b) => TOO_ALIKE.some((p) => p.includes(a) && p.includes(b));

// The right answer plus others that cannot be confused with it, in a random order.
export function choices(id, pool, n, rnd) {
  const out = [id];
  for (const c of shuffle(pool, rnd)) if (out.length < n && !out.includes(c) && !out.some((o) => alike(o, c))) out.push(c);
  return shuffle(out, rnd);
}

export const seenLetters = (s) => LETTERS.filter((l) => s.seen[l]);
const overdue = (s, l) => s.visit - s.seen[l].last - GAP[s.seen[l].box - 1];
export const due = (s) => seenLetters(s).filter((l) => overdue(s, l) >= 0)
  .sort((a, b) => !!s.seen[b].missed - !!s.seen[a].missed || s.seen[a].box - s.seen[b].box || overdue(s, b) - overdue(s, a));

const last = (w) => w.endsWith('ke') ? 'k' : soundsIn(w).at(-1); // snake ends with a k sound
const START = LETTERS.filter((l) => STARTS[l]).flatMap((l) => STARTS[l].map((w) => [w, l]));
export function feedRounds(l, n, rnd) {
  // x, ng and nk are listened for at the end of the word, the rest at the start.
  const others = START.filter(([w, first]) => !close(STARTS[l] ? first : last(w), l)).map(([w]) => w);
  return shuffle(wordsFor(l), rnd).slice(0, n).map((id) => ({ say: l, id, from: choices(id, others, 3, rnd) }));
}
export const popRound = (l, pool, rnd) => {
  const out = [l];
  // Sounds she has met come first, then the ones nearest in the order.
  const at = LETTERS.indexOf(l);
  const rest = [...LETTERS].sort((a, b) => Math.abs(LETTERS.indexOf(a) - at) - Math.abs(LETTERS.indexOf(b) - at));
  for (const x of [...shuffle(pool, rnd), ...rest]) if (out.length < 3 && !out.some((o) => close(o, x))) out.push(x);
  return { id: l, from: shuffle(out, rnd) };
};
// Words to blend must not differ by one sound only: "pin" beside "tin" is too hard to start with.
const farApart = (a, b) => { const x = soundsIn(a), y = soundsIn(b); return x.filter((c, i) => c !== y[i]).length >= 2; };
const blendRound = (id, rnd) => ({ id, from: choices(id, BLENDS.filter((b) => farApart(b, id) && farApart(id, b)), 3, rnd) });
// The word's own sounds, and one that is not in it.
const buildRound = (id, met, rnd) => {
  const own = [...new Set(soundsIn(id))];
  const extra = shuffle(met.filter((l) => !own.some((o) => close(o, l))), rnd).slice(0, 1);
  return { id, from: shuffle([...own, ...extra], rnd) };
};

export function makePlan(s, rnd = Math.random) {
  const plan = [];
  const old = due(s);
  const struggling = seenLetters(s).filter((l) => s.seen[l].missed).length;
  const unseen = LETTERS.filter((l) => !s.seen[l]);
  const fresh = unseen.slice(0, struggling > 1 ? 0 : struggling || s.visit > 1 && old.length > 2 ? 1 : 2);
  if (old.length) plan.push({ type: 'feed', rounds: old.slice(0, 2).flatMap((l) => feedRounds(l, 1, rnd)) });
  for (const l of fresh) plan.push({ type: 'meet', id: l }, { type: 'feed', rounds: feedRounds(l, 2, rnd) });
  const met = LETTERS.filter((l) => s.seen[l] || fresh.includes(l));
  const ask = [...new Set([...fresh, ...old, ...shuffle(met, rnd)])].slice(0, 4);
  while (ask.length < 3) ask.push(...fresh.length ? fresh : met);
  plan.push({ type: 'pop', rounds: ask.map((l) => popRound(l, met, rnd)) });
  // Blending with letters starts as soon as three words can be made from the sounds she has met.
  const easy = BLENDS.filter((w) => met.length >= LONG_FROM || soundsIn(w).length < 4);
  const spelt = (ls) => easy.filter((w) => soundsIn(w).every((l) => ls.includes(l)));
  const canRead = spelt(met);
  // One word with a newer sound in it, then any others.
  const newer = met.slice(-4);
  const withNew = (list) => {
    const mixed = shuffle(list, rnd), first = mixed.find((w) => soundsIn(w).some((l) => newer.includes(l)));
    return first ? [first, ...mixed.filter((w) => w !== first)] : mixed;
  };
  if (canRead.length >= 3) plan.push({ type: 'push', rounds: withNew(canRead).slice(0, 2).map((w) => blendRound(w, rnd)) });
  // The last game takes turns. Building words waits until she has got the sounds right on a later visit.
  const firm = spelt(LETTERS.filter((l) => s.seen[l]?.box > 1 && !s.seen[l].missed));
  const kind = (firm.length >= 4 ? ['rhyme', 'build', 'ear', 'build'] : ['rhyme', 'ear'])[s.visit % (firm.length >= 4 ? 4 : 2)];
  if (kind === 'build') plan.push({ type: 'build', rounds: withNew(firm).slice(0, 2).map((w) => buildRound(w, met, rnd)) });
  else if (kind === 'ear') plan.push({ type: 'ear', rounds: shuffle(easy, rnd).slice(0, 2).map((w) => blendRound(w, rnd)) });
  else plan.push({ type: 'rhyme', rounds: shuffle(RHYMES, rnd).slice(0, 2).map((pair) => {
    const [say, id] = shuffle(pair, rnd);
    const others = RHYMES.filter((p) => p !== pair).flat().filter((w) => w.slice(-2) !== id.slice(-2));
    return { say, id, from: choices(id, others.filter((w) => !alike(w, say)), 3, rnd) };
  }) });
  const newest = STICKERS.filter((w) => !s.album[w]);
  plan.push({ type: 'sticker', from: shuffle(newest.length >= 3 ? newest : STICKERS, rnd).slice(0, 3) });
  return plan;
}

// She came to play: a new visit starts. The very first one opens with the listening check.
export function startVisit(s, rnd) {
  if (s.plan) return s;
  s.visit += 1;
  s.step = 0;
  s.plan = s.checked ? makePlan(s, rnd) : [{ type: 'check' }];
  return s;
}

// right: the letters she got right twice in the check.
export function finishCheck(s, right, rnd) {
  s.checked = true;
  for (const l of right) s.seen[l] = { box: 2, last: s.visit };
  s.plan = makePlan(s, rnd);
  s.step = 0;
}

// Once per letter per visit: right first time moves it on, a miss brings it back next visit.
export function mark(s, l, right) {
  const r = s.seen[l] ??= { box: 1, last: 0 };
  if (!right) { r.box = 1; r.missed = true; } else if (r.last !== s.visit) { r.box = Math.min(5, r.box + 1); delete r.missed; }
  r.last = s.visit;
}

// The date where she is, so a new day starts at her midnight.
export const dayOf = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
export const visitsOn = (s, day) => (s.day === day ? s.today : 0);
// A visit already under way can always be finished.
export const sleepy = (s, day) => !s.plan && s.day === day && s.today >= s.limit;
export function oneMore(s, day) { if (sleepy(s, day)) s.limit = s.today + 1; }

export function finishVisit(s, sticker, day = dayOf()) {
  if (s.day !== day) { s.day = day; s.today = 0; s.limit = VISITS_A_DAY; }
  s.today += 1;
  if (sticker) s.album[sticker] = (s.album[sticker] ?? 0) + 1;
  s.stars += STARS_PER_VISIT;
  s.plan = null;
  s.step = 0;
}

// 'bought', 'on', 'off' or 'short' (not enough stars yet).
export function tapItem(s, id) {
  const item = SHOP.find((x) => x.id === id);
  let done = 'on';
  if (!s.owned.includes(id)) {
    if (purse(s) < item.cost) return 'short';
    s.spent += item.cost;
    s.owned.push(id);
    done = 'bought';
  } else if (s.wear.includes(id)) {
    s.wear = s.wear.filter((x) => x !== id);
    return 'off';
  }
  if (ON_HEAD.includes(id)) s.wear = s.wear.filter((x) => !ON_HEAD.includes(x));
  s.wear.push(id);
  return done;
}
