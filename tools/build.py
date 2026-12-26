#!/usr/bin/env python3
"""Writes sw.js, the list of files kept on the device for playing offline.
Run after any change:  python3 tools/build.py"""
import hashlib, json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
files = ['index.html', 'style.css', 'manifest.webmanifest'] + sorted(
    str(p.relative_to(root)) for d, pat in (('js', '*.js'), ('fonts', '*.woff2'), ('icons', '*.png'), ('pictures', '**/*.webp'), ('audio', '**/*.mp3')) for p in (root / d).glob(pat))
stamp = hashlib.sha256(b''.join((root / f).read_bytes() for f in files)).hexdigest()[:12]
(root / 'sw.js').write_text("""// Made by tools/build.py. Keeps every file on the device so the game runs without internet.
const CACHE = 'snow-garden-%s';
const FILES = %s;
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
""" % (stamp, json.dumps(files)))
print(stamp, len(files), 'files')
