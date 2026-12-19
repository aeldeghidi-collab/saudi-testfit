// Offline cache للـ app shell. غيّر VERSION مع كل release.
const VERSION = 'tf-v38';
const SHELL = ['./', 'index.html', 'app.js', 'plan.js', 'plot.js', 'report.js', 'bim.js', 'i18n.js', 'lib/jspdf.umd.min.js', 'lib/GLTFExporter.js', 'manifest.webmanifest', 'lib/three.min.js', 'lib/orbit.js', 'lib/postfx.js', 'lib/GLTFLoader.js',
  'lib/leaflet/leaflet.js', 'lib/leaflet/leaflet.css', 'lib/leaflet/images/marker-icon.png',
  'lib/leaflet/images/marker-icon-2x.png', 'lib/leaflet/images/marker-shadow.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/logo.png', 'icons/gem.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // tiles والخطوط من النت مباشرة
  // network first علشان التحديثات توصل، والـ cache لما مفيش نت
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
