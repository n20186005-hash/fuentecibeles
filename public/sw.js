/* Service Worker — Fuente de Cibeles (fuentecibeles.com)
 * Estrategia: network-first para navegación con caché offline de respaldo.
 * Solo mismo origen; versión cacheada para control de actualizaciones.
 */
const VERSION = 'fuentecibeles-v2026-10-26';
const SHELL = ['.', '/', '/manifest.webmanifest'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(VERSION)
      .then((cache) => cache.addAll(SHELL))
      .catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .catch(() => {})
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Solo mismo origen.
  if (url.origin !== self.location.origin || request.method !== 'GET') return;

  // Navegación: red primero, respaldo de red cacheada y luego raíz.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          if (response.ok) caches
            .open(VERSION)
            .then((cache) => cache.put(request, copy))
            .catch(() => {});
          return response;
        })
        .catch(() =>
          caches.match(request).then((cached) => cached || new Response('Sin conexión: esta página no está guardada.', {status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}}))
        )
    );
    return;
  }

  // Recursos estáticos: caché primero, revalidación en segundo plano.
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response && response.ok && request.method === 'GET') {
            const copy = response.clone();
            caches
              .open(VERSION)
              .then((cache) => cache.put(request, copy))
              .catch(() => {});
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
