// One audio context for everything. Clips are fetched whole and decoded, which works offline on iPhone.
let ctx = null, ear = null, current = null, request = 0, micLive = false;
const cache = new Map();
const wave = new Uint8Array(512);
export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const session = (type) => { try { if (navigator.audioSession) navigator.audioSession.type = type; } catch { /* older iPhones */ } };

// Must be called from a tap. "playback" keeps sound on when an iPhone's silent switch is on.
export function unlock() {
  if (!micLive) session('playback');
  ctx ??= new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
  return ctx;
}
export const micOn = (on) => { micLive = on; session(on ? 'play-and-record' : 'playback'); };

function buffer(name) {
  if (!cache.has(name)) cache.set(name, fetch(`audio/${name}.mp3`)
    .then((r) => { if (!r.ok) throw new Error(name); return r.arrayBuffer(); })
    .then((b) => ctx.decodeAudioData(b)).catch(() => { cache.delete(name); return null; }));
  return cache.get(name);
}
export const preload = (names) => { if (ctx) names.forEach(buffer); };
// A grown-up's own recording takes the place of a clip.
// Its place is taken straight away, so a tap that comes first waits for it.
export function replace(name, blob) {
  const ready = blob.arrayBuffer().then((b) => unlock().decodeAudioData(b));
  cache.set(name, ready.catch(() => { cache.delete(name); return null; }));
  return ready;
}

function stop() {
  const was = current;
  current = null;
  if (was) { try { was.src.stop(); } catch { /* already over */ } was.done(false); }
}
export const hush = () => { request++; stop(); };

// Resolves true once heard, false if something newer cut it off or it could not play.
export async function play(name) {
  const mine = ++request;
  stop();
  if (!ctx) return false;
  const buf = await Promise.race([buffer(name), wait(3000)]);
  if (mine !== request) return false;
  if (!buf || micLive) { await wait(500); return false; }
  while (document.hidden) await new Promise((r) => document.addEventListener('visibilitychange', r, { once: true }));
  if (ctx.state !== 'running') await Promise.race([ctx.resume().catch(() => {}), wait(600)]);
  if (mine !== request) return false;
  return new Promise((resolve) => {
    const src = ctx.createBufferSource();
    src.buffer = buf;
    if (!ear) { ear = ctx.createAnalyser(); ear.fftSize = 512; ear.connect(ctx.destination); }
    src.connect(ear);
    let timer;
    const me = { src, done(ok) { clearTimeout(timer); if (current === me) current = null; resolve(ok); } };
    current = me;
    src.onended = () => me.done(true);
    timer = setTimeout(() => me.done(false), buf.duration * 1000 + 1500); // never leave the game stuck
    src.start();
  });
}
// How loud the voice is now, 0 to 1. Mouths follow it.
export function level() {
  if (!current || !ear) return 0;
  ear.getByteTimeDomainData(wave);
  let sum = 0;
  for (const v of wave) sum += ((v - 128) / 128) ** 2;
  return Math.min(1, Math.sqrt(sum / wave.length) * 5);
}

// Little sounds made on the spot, so every tap is answered at once.
function note(freq, { to = freq, secs = .16, type = 'sine', gain = .1, at = 0 } = {}) {
  if (!ctx || ctx.state !== 'running' || micLive) return;
  const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  o.frequency.exponentialRampToValueAtTime(to, t + secs);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(.001, t + secs);
  o.connect(g).connect(ctx.destination);
  o.start(t); o.stop(t + secs);
}
export const tick = () => note(520, { to: 700, secs: .08 });
export const soft = () => note(300, { to: 220, secs: .16, gain: .07 });
export const chime = () => [523, 659, 784].forEach((f, i) => note(f, { at: i * .08, secs: .3 }));
export const grow = (i) => note([392, 440, 523, 587, 659, 784, 880, 988][i % 8], { secs: .22, gain: .08 });
export const pop = () => note(240, { to: 900, secs: .09, type: 'triangle', gain: .14 });
export const munch = () => [0, .16, .32].forEach((at) => note(180, { to: 90, secs: .09, type: 'square', gain: .05, at }));
export const fanfare = () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => note(f, { at: i * .12, secs: .35 }));
