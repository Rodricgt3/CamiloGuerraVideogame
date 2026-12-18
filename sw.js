const CORE = 'rodricgt3-core-v17';
const AUTO_CACHE = 'cg-autos-1';
const ASSETS = [
 './',
 './index.html',
 './juego.html',
 './manifest.webmanifest',
 './controls.js',
 './coches.js',
 './precarga.js',
 './seleccion.js',
 './tutorial.js',
 './motor.js',
 './game.js',
 './npc-lod.js',
 './meshopt_simplifier.js',
 './meshopt_encoder.js',
 './parrilla.css',
 './interfaz.css',
 './three.js',
 './taller.js',
 './menu.css',
 './mobile.css',
 './studio.css',
 './taller.css',
 './tutorial.css',
 './logo.png',
 './logo.jpg',
 './icon-180.png',
 './icon-192.png',
 './icon-512.png',
 './cover.jpg',
 './mobile.jpg',
 './desktop.jpg',
 './asphalt_02_diff.jpg',
 './grass_path_2_diff.jpg',
 './normal.jpg',
 './sky.hdr',
 './direct.glb',
 './models/grada405.png',
 './models/grada644.png',
 './loading/load1.jpg',
 './loading/load2.jpg',
 './loading/load3.jpg',
 './loading/load4.jpg',
 './loading/load5.jpg',
 './loading/load6.jpg',
 './loading/showcase-tokyo.jpg',
 './loading/showcase-circuit.jpg',
 './loading/showcase-garage.jpg',
 './autos/apollo.jpg',
 './autos/audi.jpg',
 './autos/c8.jpg',
 './autos/carreragt.jpg',
 './autos/jesko.jpg',
 './autos/mclaren.jpg',
 './autos/mustang.jpg',
 './autos/p918.jpg',
 './autos/porsche.jpg',
 './autos/revuelto.jpg',
 './autos/rexy.jpg',
 './autos/sf90.jpg',
 './autos/sterrato.jpg',
 './autos/sto.jpg',
 './autos/tesla.jpg',
 './autos/turbo.jpg',
 './sonidos/bancos.js',
 './sonidos/765lt.wav',
 './sonidos/audi.wav',
 './sonidos/c8.wav',
 './sonidos/carreragt.wav',
 './sonidos/gt3rs.wav',
 './sonidos/intro.wav',
 './sonidos/mclaren650s.wav',
 './sonidos/mustang.wav',
 './sonidos/p918.wav',
 './sonidos/sf90.wav',
 './sonidos/sterrato.wav',
 './sonidos/svj.wav',
 './sonidos/temerario.wav',
 './sonidos/tesla.wav',
 './sonidos/turbos.wav'
];

self.addEventListener('install', event => {
 event.waitUntil(
  caches.open(CORE)
   .then(cache => Promise.allSettled(ASSETS.map(url => cache.add(url))))
   .then(() => self.skipWaiting())
 );
});

self.addEventListener('activate', event => {
 event.waitUntil(
  caches.keys()
   .then(keys => Promise.all(
    keys.filter(k => k !== CORE && k !== AUTO_CACHE).map(k => caches.delete(k))
   ))
   .then(() => self.clients.claim())
 );
});

self.addEventListener('fetch', event => {
 const req = event.request;
 if (req.method !== 'GET') return;
 const url = new URL(req.url);
 if (url.origin !== self.location.origin) return;

 const isGlb = url.pathname.endsWith('.glb') && url.pathname.includes('/models/');
 if (req.mode === 'navigate' || /\.(html|js|css|webmanifest)$/i.test(url.pathname)) {
  event.respondWith(
   fetch(req).then(res => {
    if (res && res.ok) {
     const copy = res.clone();
     event.waitUntil(caches.open(CORE).then(c => c.put(req, copy)).catch(() => {}));
    }
    return res;
   }).catch(() => caches.match(req, { ignoreSearch: true }).then(h => h || (req.mode === 'navigate' ? caches.match('./juego.html', { ignoreSearch: true }) : undefined)))
  );
  return;
 }
 event.respondWith(
  caches.match(req, { ignoreSearch: true }).then(hit => {
   if (hit) return hit;
   return fetch(req).then(res => {
    if (res && res.ok && !isGlb) {
     const copy = res.clone();
     event.waitUntil(caches.open(CORE).then(c => c.put(req, copy)).catch(() => {}));
    }
    return res;
   });
  })
 );
});
