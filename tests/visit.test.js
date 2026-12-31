import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as V from '../js/visit.js';
import * as W from '../js/words.js';
import { picture, strokes } from '../js/art.js';

const seeded = (n) => () => ((n = (n * 16807) % 2147483647) - 1) / 2147483646;

// Plays a whole child's journey. miss(l) says whether she gets that letter wrong.
function journey(visits, rnd, known = [], miss = () => false) {
  let s = V.newState();
  const log = [];
  for (let i = 0; i < visits; i++) {
    V.startVisit(s, rnd);
    if (!s.checked) V.finishCheck(s, known, rnd);
    log.push(s.plan);
    for (const t of s.plan) {
      assert.ok(V.goodStep(t), JSON.stringify(t));
      if (t.type === 'meet') s.seen[t.id] ??= { box: 1, last: s.visit };
      for (const r of t.rounds ?? []) {
        if (t.type === 'build') {
          const own = new Set(W.soundsIn(r.id));
          assert.ok([...own].every((l) => r.from.includes(l) && s.seen[l]), 'built from sounds she has met');
          assert.equal(r.from.length, own.size + 1);
          assert.ok(!r.from.some((a) => [...own].some((b) => a !== b && !own.has(a) && W.close(a, b))), 'the spare is not a sound-alike');
          continue;
        }
        assert.ok(r.from.includes(r.id));
        assert.equal(new Set(r.from).size, 3, 'three different choices');
        if (t.type === 'pop') assert.ok(!r.from.some((l) => l !== r.id && W.close(l, r.id)), 'no sound-alikes');
        if (t.type === 'push') assert.ok(W.soundsIn(r.id).every((l) => s.seen[l]), 'only sounds she has met');
        if (t.type === 'pop') V.mark(s, r.id, !miss(r.id));
        if (t.type === 'feed') { assert.equal(r.from.filter((w) => W.wordsFor(r.say).includes(w)).length, 1, 'only one right answer'); V.mark(s, r.say, !miss(r.say)); }
        if (t.type === 'rhyme') assert.ok(!r.from.includes(r.say));
      }
    }
    s = V.readState(JSON.stringify(s));
    assert.ok(s.plan, 'plan survives a reload');
    V.finishVisit(s, s.plan.at(-1).from[0]);
  }
  return { s, log };
}

test('every plan is valid for many children', () => {
  for (let n = 1; n < 400; n++) journey(24, seeded(n), W.FIRST_CHECK.slice(0, n % 9), (l) => n % 3 === 0 && l === 'p');
});
test('at most two new sounds a visit, in order, and all of them arrive', () => {
  const { log } = journey(30, seeded(5));
  const met = log.map((p) => p.filter((t) => t.type === 'meet').map((t) => t.id));
  assert.ok(met.every((m) => m.length <= 2));
  assert.deepEqual(met.flat(), W.LETTERS);
});
test('sounds she already knows are not taught again', () => {
  const { log } = journey(1, seeded(3), ['m', 'a']);
  assert.deepEqual(log[0].filter((t) => t.type === 'meet').map((t) => t.id), ['s', 'd']);
});
test('blending with letters starts once m a s d t are met, using only met sounds', () => {
  const { log } = journey(6, seeded(9));
  assert.deepEqual(log.map((p) => p.some((t) => t.type === 'push')).slice(0, 3), [false, false, true]);
  assert.ok(log[2].find((t) => t.type === 'push').rounds.every((r) => /^[masdti]+$/.test(r.id)));
  assert.ok(log.at(-1).some((t) => t.type === 'push'));
  assert.ok(journey(1, seeded(2), W.LETTERS).log[0].some((t) => t.type === 'push'));
});
test('a missed sound comes back next visit', () => {
  const s = V.newState(); s.visit = 4; s.seen.s = { box: 4, last: 1 };
  V.mark(s, 's', false); s.visit = 5;
  assert.equal(V.due(s)[0], 's');
});
test('a miss then a hit in one visit does not count as known', () => {
  const s = V.newState(); s.visit = 2; V.mark(s, 's', false); V.mark(s, 's', true);
  assert.deepEqual(s.seen.s, { box: 1, missed: true, last: 2 });
});
test('no new sounds while two are shaky', () => {
  const s = V.newState(); s.visit = 3; s.seen = { s: { box: 1, last: 2, missed: true }, a: { box: 1, last: 2, missed: true } };
  assert.ok(!V.makePlan(s, seeded(1)).some((t) => t.type === 'meet'));
});
test('a two-way rhyme trap is never offered', () => {
  for (let n = 1; n < 300; n++) { const s = V.newState(); s.visit = 2;
    for (const r of V.makePlan(s, seeded(n)).find((t) => t.type === 'rhyme').rounds) {
      const ends = (w) => W.RHYMES.findIndex((p) => p.includes(w));
      assert.ok(r.from.filter((w) => w.slice(-2) === r.say.slice(-2)).length === 1, JSON.stringify(r)); assert.ok(ends(r.id) >= 0); } }
});
test('shop: buy, take off, too dear, one hat at a time', () => {
  const s = V.newState(); s.stars = 8;
  assert.equal(V.tapItem(s, 'hat'), 'bought'); assert.equal(V.tapItem(s, 'crown'), 'bought');
  assert.deepEqual(s.wear, ['crown']); assert.equal(V.tapItem(s, 'scarf'), 'short');
  assert.equal(V.tapItem(s, 'hat'), 'on'); assert.deepEqual(s.wear, ['hat']); assert.equal(V.tapItem(s, 'hat'), 'off');
  assert.equal(V.purse(s), 0);
});
test('Pip is sleepy after two visits, until tomorrow or one more is allowed', () => {
  const s = V.newState(), go = (day) => { s.plan = [{ type: 'sticker', from: ['sun'] }]; V.finishVisit(s, 'sun', day); };
  assert.ok(!V.sleepy(s, 'mon')); go('mon'); assert.ok(!V.sleepy(s, 'mon')); go('mon'); assert.ok(V.sleepy(s, 'mon'));
  const back = V.readState(JSON.stringify(s)); assert.ok(V.sleepy(back, 'mon'));
  V.oneMore(s, 'mon'); V.oneMore(s, 'mon'); assert.ok(!V.sleepy(s, 'mon')); go('mon'); assert.ok(V.sleepy(s, 'mon'));
  s.plan = [{ type: 'sticker', from: ['sun'] }]; assert.ok(!V.sleepy(s, 'mon'), 'a visit under way can be finished'); s.plan = null;
  assert.ok(!V.sleepy(s, 'tue')); go('tue'); assert.equal(s.today, 1); go('tue'); assert.ok(V.sleepy(s, 'tue'));
  const old = JSON.parse(JSON.stringify(s)); delete old.day; delete old.today; delete old.limit;
  const kept = V.readState(JSON.stringify(old)); assert.equal(kept.stars, s.stars); assert.ok(!V.sleepy(kept, 'tue'));
  assert.equal(V.dayOf(new Date(2027, 0, 5, 23, 59)), '2027-1-5');
});
test('broken saves give a working game', () => {
  for (const t of ['', 'null', '{}', '{"v":1}', '{"v":1,"visit":2,"plan":[{"type":"pop"}],"step":0,"seen":{"s":{"box":9}}}'])
    assert.equal(V.readState(t).plan, null);
});
test('every clip the game can ask for exists', () => {
  const has = (f) => assert.ok(fs.existsSync(new URL(`../audio/${f}.mp3`, import.meta.url)), f);
  W.STICKERS.forEach((w) => has(`word/${w}`));
  has('line/sleepy');
  for (const l of W.LETTERS) for (let n = 1; n <= W.TAKES; n++) has(`sound/${l}${n}`);
});
test('sh, th, ch, qu, ng and nk count as one sound', () => {
  assert.deepEqual(['ship', 'moth', 'chips', 'quilt', 'ring', 'sink', 'cat'].map((w) => W.soundsIn(w).join('-')), ['sh-i-p', 'm-o-th', 'ch-i-p-s', 'qu-i-l-t', 'r-i-ng', 's-i-nk', 'c-a-t']);
  assert.ok(W.BLENDS.every((w) => W.soundsIn(w).every((l) => W.LETTERS.includes(l))));
});
test('building words comes round, and longer words wait', () => {
  const { log } = journey(26, seeded(8));
  assert.ok(log.filter((p) => p.some((t) => t.type === 'build')).length >= 5);
  const met = new Set();
  for (const p of log) { p.forEach((t) => t.type === 'meet' && met.add(t.id));
    for (const t of p) if (['push', 'ear', 'build'].includes(t.type) && met.size < W.LONG_FROM) assert.ok(t.rounds.every((r) => W.soundsIn(r.id).length < 4)); }
});
test('x, ng and nk are listened for at the end of words', () => {
  for (const l of ['x', 'ng', 'nk']) for (let n = 1; n < 100; n++) for (const r of V.feedRounds(l, 2, seeded(n)))
    assert.equal(r.from.filter((w) => w.endsWith(l)).length, 1);
});
test('every sound has strokes to trace, and every word has a picture', () => {
  for (const l of W.LETTERS) assert.ok(strokes(l).length && !strokes(l).join().includes('NaN'), l);
  for (const w of W.STICKERS) {
    const file = picture(w).match(/href="([^"]+)"/)?.[1];
    assert.ok(file ? fs.existsSync(file) : ['three', 'six'].includes(w), w);
  }
  for (const { id } of W.SHOP) for (const f of [id, `on-${id}`]) assert.ok(fs.existsSync(`pictures/wear/${f}.webp`), f);
});
test('an old save carries on with the next sounds', () => {
  const s = V.newState(); s.checked = true; s.visit = 9; s.stars = 27; s.album = { sun: 2 };
  for (const l of W.FIRST_CHECK) s.seen[l] = { box: 4, last: 9 };
  const now = V.readState(JSON.stringify(s)); V.startVisit(now, seeded(4));
  assert.deepEqual(now.plan.filter((t) => t.type === 'meet').map((t) => t.id), ['g', 'o']); assert.equal(now.stars, 27);
});
test('every line the page asks for exists', () => {
  const page = fs.readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  for (const [, l] of page.matchAll(/tell\('(\w+)'\)/g)) assert.ok(fs.existsSync(new URL(`../audio/line/${l}.mp3`, import.meta.url)), l);
  for (const l of ['feed', 'ends']) assert.ok(fs.existsSync(new URL(`../audio/line/${l}.mp3`, import.meta.url)), l);
});
