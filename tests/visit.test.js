import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as V from '../js/visit.js';
import * as W from '../js/words.js';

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
        assert.ok(r.from.includes(r.id));
        assert.equal(new Set(r.from).size, 3, 'three different choices');
        if (t.type === 'pop') V.mark(s, r.id, !miss(r.id));
        if (t.type === 'feed') { assert.equal(r.from.filter((w) => W.STARTS[r.say].includes(w)).length, 1, 'only one right answer'); V.mark(s, r.say, !miss(r.say)); }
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
  for (let n = 1; n < 400; n++) journey(12, seeded(n), W.LETTERS.slice(0, n % 9), (l) => n % 3 === 0 && l === 'p');
});
test('at most two new sounds a visit, in order, and all of them arrive', () => {
  const { log } = journey(6, seeded(5));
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
test('broken saves give a working game', () => {
  for (const t of ['', 'null', '{}', '{"v":1}', '{"v":1,"visit":2,"plan":[{"type":"pop"}],"step":0,"seen":{"s":{"box":9}}}'])
    assert.equal(V.readState(t).plan, null);
});
test('every clip the game can ask for exists', () => {
  const has = (f) => assert.ok(fs.existsSync(new URL(`../audio/${f}.mp3`, import.meta.url)), f);
  W.STICKERS.forEach((w) => has(`word/${w}`));
  for (const l of W.LETTERS) for (let n = 1; n <= W.TAKES; n++) has(`sound/${l}${n}`);
});
