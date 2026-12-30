'use strict';
const CACHE = 'khattat-/*@VERSION@*/';
const CORE = [
  'index.html', 'manifest.webmanifest', 'harfbuzz.wasm', 'hb-fallback.js', 'clipper.js',
  'fonts/aref-ruqaa.ttf', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'
];
const ASSETS = /*@ASSETS@*/[];
const ALL = Array.from(new Set(CORE.concat(ASSETS)));
let warming = null;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(Promise.all([
    caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('khattat-') && key !== CACHE).map(async key => {
      // vocalisation (6 Mo, fichiers numérotés) : reprise d'une version à l'autre sans nouveau téléchargement
      const old = await caches.open(key), cache = await caches.open(CACHE);
      for (const url of ASSETS.filter(a => a.startsWith('voc/'))) {
        const hit = await old.match(url);
        if (hit && !(await cache.match(url))) await cache.put(url, hit);
      }
      return caches.delete(key);
    }))),
    self.clients.claim()
  ]));
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put('index.html', copy));
      }
      return response;
    }).catch(() => caches.match('index.html')));
    return;
  }
  event.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(event.request);
    if (cached) return cached;
    const response = await fetch(event.request);
    if (response.ok) await cache.put(event.request, response.clone());
    return response;
  }));
});

async function prepareOffline(client) {
  const cache = await caches.open(CACHE);
  const total = ALL.length;
  let done = 0, failed = 0;
  const progress = state => client.postMessage({ type: 'offline-progress', state, done, total, failed });
  progress('start');
  for (let i = 0; i < ALL.length; i += 6) {
    await Promise.all(ALL.slice(i, i + 6).map(async url => {
      try {
        if (!(await cache.match(url))) {
          const response = await fetch(url);
          if (!response.ok) throw new Error(url + ' : ' + response.status);
          await cache.put(url, response);
        }
      } catch (e) {
        failed++;
      }
      done++;
      if (done === total || done % 5 === 0) progress('progress');
    }));
  }
  progress(failed ? 'error' : 'ready');
}

self.addEventListener('message', event => {
  if (event.data?.type !== 'CACHE_ALL' || !event.source) return;
  if (!warming) {
    warming = prepareOffline(event.source).catch(() => {
      event.source.postMessage({ type: 'offline-progress', state: 'error', done: 0, total: ALL.length, failed: ALL.length });
    }).finally(() => { warming = null; });
  }
});
