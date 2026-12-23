/**
 * BEE Service Worker
 *
 * Caches the app shell, icons, fonts, and bundled static JS/CSS assets
 * (which include the Crop Problem Codex, price guide, storage tips, and all
 * EN/YO/IG/HA translations) so BEE opens and works offline.
 *
 * STRICT RULE: Never cache /api/scan or /api/ask responses.
 */

const APP_VERSION = '2026-12-23-v3';
const CACHE_NAME = `bee-shell-${APP_VERSION}`;
const FONTS_CACHE = 'bee-fonts-v1';

const APP_SHELL_URLS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/icon.svg',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/pwa-maskable-512x512.png',
  '/apple-touch-icon.png',
  '/images/hero-farmer.jpg',
  '/images/market-produce.jpg',
  '/images/scan-crop.jpg',
  '/images/mix-quantity.jpg',
  '/images/farm-field.jpg',
  '/images/crop-record.jpg',
  '/images/crop-maize.jpg',
  '/images/crop-tubers.jpg',
  '/images/sample-maize.jpg',
  '/images/sample-tomato.jpg',
  '/images/sample-cocoa.jpg',
];

function isNeverCachedApi(pathname) {
  return (
    pathname.startsWith('/api/scan') ||
    pathname.startsWith('/api/ask') ||
    pathname.startsWith('/api/')
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        APP_SHELL_URLS.map((url) =>
          cache.add(url).catch(() => {
            // Skip optional asset failures cleanly so install never aborts
          }),
        ),
      ),
    ),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.map((key) => {
            if (key.startsWith('bee-shell-') && key !== CACHE_NAME) {
              return caches.delete(key);
            }
            return Promise.resolve(false);
          }),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || typeof data !== 'object') return;
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  if (data.type === 'GET_VERSION' && event.ports && event.ports[0]) {
    event.ports[0].postMessage({ version: APP_VERSION });
  }
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // NEVER cache /api/scan, /api/ask, or any API endpoint.
  if (url.origin === self.location.origin && isNeverCachedApi(url.pathname)) {
    event.respondWith(fetch(request));
    return;
  }

  // Google Fonts: cache-first for offline typography
  if (
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com'
  ) {
    event.respondWith(
      caches.open(FONTS_CACHE).then((cache) =>
        cache.match(request).then((cached) => {
          if (cached) return cached;
          return fetch(request)
            .then((response) => {
              if (response && (response.status === 200 || response.type === 'opaque')) {
                cache.put(request, response.clone());
              }
              return response;
            })
            .catch(() => cached || Response.error());
        }),
      ),
    );
    return;
  }

  // Ignore other cross-origin requests
  if (url.origin !== self.location.origin) return;

  // Navigation requests (HTML): network-first, fallback to cached index.html
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('/index.html', copy));
          }
          return response;
        })
        .catch(() =>
          caches.match('/index.html').then((cached) => cached || caches.match('/')),
        ),
    );
    return;
  }

  // Static app assets (JS, CSS, SVG, PNG, WOFF2, manifest): stale-while-revalidate
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(request).then((cached) => {
        const networkFetch = fetch(request)
          .then((response) => {
            if (response && response.ok && response.status === 200) {
              cache.put(request, response.clone());
            }
            return response;
          })
          .catch(() => cached);

        return cached || networkFetch;
      }),
    ),
  );
});
