// Scope all keys to the sequel. Other games also live on spacepanda99.github.io.
const ROOT = self.registration.scope;
const CACHE = 'angry-cats2-v203';
const CORE = ['index.html', 'updates.js', 'game.js', 'sequel.js', 'backdrop.js', 'duel.js', 'matter.min.js', 'manifest.json', 'fonts/fonts.css'];
const FILES = [...CORE, 'icon-192.png', 'icon-512.png', 'music-menu.ogg', 'music-game.ogg', 'jingle-win.ogg', 'jingle-lose.ogg',
  'fonts/Fredoka-500.woff2','fonts/Fredoka-700.woff2','fonts/LuckiestGuy-400.woff2','fonts/Bangers-400.woff2','fonts/Chewy-400.woff2','fonts/DancingScript-700.woff2'];
const key = file => new URL(file, ROOT).href;

// GitHub Pages and the phone can both cache a previous deployment.
function latest(file) {
  const url = new URL(file, ROOT);
  url.searchParams.set('check', Date.now());
  return fetch(url, {cache:'no-store'});
}
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await Promise.all(FILES.map(async file => {
    const response = await latest(file);
    if (!response.ok) throw Error(file);
    await cache.put(key(file), response);
  }));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const name of await caches.keys()) {
    if (name.startsWith('angry-cats2-') && name !== CACHE) await caches.delete(name);
  }
  await self.clients.claim();
})()));

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(ROOT) || request.headers.has('range')) return;
  const file = request.url.slice(ROOT.length).split('?')[0] || 'index.html';
  if (!CORE.includes(file) && !/\.(png|ogg|woff2)$/.test(file)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    let response;
    try {
      response = await (CORE.includes(file) ? latest(file) : fetch(request, {cache:'no-cache'}));
      if (response.ok) {
        try { await cache.put(key(file), response.clone()); } catch { /* Low device storage */ }
        return response;
      }
    } catch { /* Network unavailable */ }
    return await cache.match(key(file)) || response || Response.error();
  })());
});

// On mobile an icon tap can resume an existing window without a navigation.
// Compare the deployed files without changing the running game's cached copy.
self.addEventListener('message', event => {
  if (event.data !== 'check-release') return;
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const changed = await Promise.all(CORE.map(async file => {
      const old = await cache.match(key(file));
      const fresh = await latest(file);
      if (!fresh.ok) throw Error(file);
      return !old || await old.text() !== await fresh.text();
    }));
    if (changed.some(Boolean)) event.source.postMessage('release-ready');
  })().catch(() => {}));
});
