// A grown-up's own recordings of the letter sounds, kept on this device.
export const canRecord = () => !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder)
  && (document.featurePolicy?.allowsFeature?.('microphone') ?? window.self === window.top);

const open = () => new Promise((resolve, reject) => {
  const r = indexedDB.open('snow-garden', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('sounds');
  r.onsuccess = () => resolve(r.result);
  r.onerror = r.onblocked = () => reject(r.error);
});
const run = (mode, act) => open().then((db) => new Promise((resolve, reject) => {
  const t = db.transaction('sounds', mode), out = act(t.objectStore('sounds'));
  t.oncomplete = () => { resolve(out); db.close(); };
  t.onerror = t.onabort = () => reject(t.error);
}));

export async function recordings() {
  try {
    const got = [];
    await run('readonly', (s) => { s.openCursor().onsuccess = (e) => { const c = e.target.result; if (c) { got.push([c.key, new Blob([c.value.bytes], { type: c.value.type })]); c.continue(); } }; });
    return got;
  } catch { return []; }
}
// Kept as plain bytes: some iPhones lose stored Blobs.
export async function saveRecording(letter, blob) {
  try { const bytes = await blob.arrayBuffer(); await run('readwrite', (s) => s.put({ bytes, type: blob.type }, letter)); return true; } catch { return false; }
}

// Records until stopped, or for 4 seconds.
export async function record() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const rec = new MediaRecorder(stream), parts = [];
  rec.ondataavailable = (e) => { if (e.data.size) parts.push(e.data); };
  const done = new Promise((resolve, reject) => {
    rec.onstop = () => { stream.getTracks().forEach((t) => t.stop()); parts.length ? resolve(new Blob(parts, { type: rec.mimeType })) : reject(new Error('empty')); };
  });
  rec.start();
  const stop = () => { if (rec.state !== 'inactive') rec.stop(); };
  setTimeout(stop, 4000);
  return { stop, done };
}
