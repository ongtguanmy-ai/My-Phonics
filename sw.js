// Made by tools/build.py. Keeps every file on the device so the game runs without internet.
const CACHE = 'snow-garden-bf1d5dc885ad';
const FILES = ["index.html", "style.css", "manifest.webmanifest", "audio/line/again.mp3", "audio/line/another.mp3", "audio/line/back.mp3", "audio/line/bloom.mp3", "audio/line/bye.mp3", "audio/line/catch.mp3", "audio/line/check.mp3", "audio/line/ear.mp3", "audio/line/feed.mp3", "audio/line/goodlistening.mp3", "audio/line/learn.mp3", "audio/line/lovely.mp3", "audio/line/make.mp3", "audio/line/more.mp3", "audio/line/push.mp3", "audio/line/rhyme.mp3", "audio/line/rub.mp3", "audio/line/sticker.mp3", "audio/line/thanks.mp3", "audio/line/thatsit.mp3", "audio/line/wear.mp3", "audio/line/welcome.mp3", "audio/line/workedout.mp3", "audio/line/yes.mp3", "audio/line/yousay.mp3", "audio/sound/a1.mp3", "audio/sound/a2.mp3", "audio/sound/a3.mp3", "audio/sound/a4.mp3", "audio/sound/d1.mp3", "audio/sound/d2.mp3", "audio/sound/d3.mp3", "audio/sound/d4.mp3", "audio/sound/i1.mp3", "audio/sound/i2.mp3", "audio/sound/i3.mp3", "audio/sound/i4.mp3", "audio/sound/m1.mp3", "audio/sound/m2.mp3", "audio/sound/m3.mp3", "audio/sound/m4.mp3", "audio/sound/n1.mp3", "audio/sound/n2.mp3", "audio/sound/n3.mp3", "audio/sound/n4.mp3", "audio/sound/p1.mp3", "audio/sound/p2.mp3", "audio/sound/p3.mp3", "audio/sound/p4.mp3", "audio/sound/s1.mp3", "audio/sound/s2.mp3", "audio/sound/s3.mp3", "audio/sound/s4.mp3", "audio/sound/t1.mp3", "audio/sound/t2.mp3", "audio/sound/t3.mp3", "audio/sound/t4.mp3", "audio/word/ant.mp3", "audio/word/apple.mp3", "audio/word/arrow.mp3", "audio/word/cat.mp3", "audio/word/clock.mp3", "audio/word/dad.mp3", "audio/word/dinosaur.mp3", "audio/word/dog.mp3", "audio/word/duck.mp3", "audio/word/frog.mp3", "audio/word/hat.mp3", "audio/word/igloo.mp3", "audio/word/ink.mp3", "audio/word/insect.mp3", "audio/word/map.mp3", "audio/word/mat.mp3", "audio/word/moon.mp3", "audio/word/mountain.mp3", "audio/word/mouse.mp3", "audio/word/nap.mp3", "audio/word/nat.mp3", "audio/word/nest.mp3", "audio/word/net.mp3", "audio/word/nut.mp3", "audio/word/pan.mp3", "audio/word/pig.mp3", "audio/word/pin.mp3", "audio/word/pip.mp3", "audio/word/sad.mp3", "audio/word/sit.mp3", "audio/word/snake.mp3", "audio/word/soap.mp3", "audio/word/sock.mp3", "audio/word/spoon.mp3", "audio/word/sun.mp3", "audio/word/tap.mp3", "audio/word/tent.mp3", "audio/word/tin.mp3", "audio/word/tip.mp3", "audio/word/van.mp3", "fonts/andika-latin-400-normal.woff2", "fonts/andika-latin-700-normal.woff2", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "js/app.js", "js/art.js", "js/audio.js", "js/record.js", "js/visit.js", "js/words.js", "pictures/nat-talk.webp", "pictures/nat.webp", "pictures/pip-talk.webp", "pictures/pip.webp", "pictures/tall.webp", "pictures/tip-talk.webp", "pictures/tip.webp", "pictures/wide.webp"];
self.addEventListener('install', (e) => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await Promise.all(FILES.map(async (f) => {
    const r = await fetch(f, { cache: 'reload' });
    if (!r.ok) throw new Error(f);
    // Copied so that a host's redirect cannot stop a page opening offline.
    await cache.put(f, new Response(await r.blob(), { headers: { 'Content-Type': r.headers.get('Content-Type') || '' } }));
  }));
  await self.skipWaiting();
})()));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('snow-garden-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const path = e.request.mode === 'navigate' ? 'index.html' : url.pathname.slice(new URL(self.registration.scope).pathname.length);
  e.respondWith(caches.open(CACHE).then((c) => c.match(path)).then((hit) => hit || fetch(e.request)));
});
