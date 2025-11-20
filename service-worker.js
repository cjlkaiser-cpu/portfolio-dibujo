const CACHE_NAME = 'portfolio-arte-v2';
const urlsToCache = [
  '/portfolio-dibujo/',
  '/portfolio-dibujo/index.html',
  '/portfolio-dibujo/obra-lapiz.html',
  '/portfolio-dibujo/obra-carboncillo.html',
  'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js',
  '/portfolio-dibujo/Seguimiento dibujo/Primer dibujo lápiz. Octubre 2025/Final.jpeg',
  '/portfolio-dibujo/Seguimiento dibujo/Primer dibujo lápiz. Octubre 2025/Modeloreferencia.jpeg',
  '/portfolio-dibujo/Seguimiento dibujo/Primer dibujo lápiz. Octubre 2025/IMG_9642.jpeg'
];

// Instalación del Service Worker
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Cache abierto');
        return cache.addAll(urlsToCache);
      })
      .catch(err => {
        console.log('Error al cachear archivos:', err);
      })
  );
  self.skipWaiting();
});

// Activación del Service Worker
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('Eliminando cache antigua:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Interceptar peticiones
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Cache hit - devolver respuesta cacheada
        if (response) {
          return response;
        }

        // Clone la petición
        const fetchRequest = event.request.clone();

        return fetch(fetchRequest).then(response => {
          // Verificar si es una respuesta válida
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }

          // Clone la respuesta
          const responseToCache = response.clone();

          caches.open(CACHE_NAME)
            .then(cache => {
              cache.put(event.request, responseToCache);
            });

          return response;
        });
      })
      .catch(() => {
        // Si falla, retornar página offline si está disponible
        return caches.match('/portfolio-dibujo/index.html');
      })
  );
});
