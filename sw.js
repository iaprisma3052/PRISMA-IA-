const CACHE_NAME = 'prisma-ia-v1';
const urlsToCache = [
    './',
    './index.html',
    './manifest.json',
    './src/assets/icon-192.png',
    './src/assets/icon-512.png'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(urlsToCache))
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                if (response) {
                    return response;
                }
                return fetch(event.request);
            })
    );
});
