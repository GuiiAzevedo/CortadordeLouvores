// guarda o app no celular para abrir sem internet
const CACHE = 'louvores-ed007a322766';
const FILES = ['./','index.html','app.js','worker.js','manifest.webmanifest','icon-192.png','icon-512.png',
  'models/yamnet.tflite','wasm/audio_wasm_module_internal.js','wasm/audio_wasm_module_internal.wasm'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('louvores-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request)));
});
