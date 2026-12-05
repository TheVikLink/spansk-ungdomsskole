// Generated build identifier; run npm run build:app after changing app assets.
const APP_BUILD = 'd2eb979e03e05c41';
const CACHE_NAME = `spansk123-shell-${APP_BUILD}`;
const AUDIO_CACHE = 'spansk123-audio-v1';
const APP_SHELL = ['./index.html', './dist/tailwind.css', './manifest.webmanifest'];
const absolute = relative => new URL(relative, self.registration.scope).href;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL.map(url => new Request(absolute(url), { cache: 'reload' })));
    const indexRes = await cache.match(absolute('./index.html'));
    if (indexRes && !indexRes.redirected) {
      await cache.put(absolute('./'), indexRes.clone());
    }
    // The inline app stays in memory. Clients choose when to reload it.
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const audioCache = await caches.open(AUDIO_CACHE);
    for (const request of await audioCache.keys()) {
      if (request.url.startsWith(absolute('audio/uttale/refold-v1/')) && /_letter\.mp3$/.test(new URL(request.url).pathname)) await audioCache.delete(request);
    }
    for (const key of await caches.keys()) {
      if (key === CACHE_NAME || key === AUDIO_CACHE) continue;
      if (!key.startsWith('spansk123-shell-') && !/^spansk123-v\d+$/.test(key)) continue;
      // Keep full audio already cached by older app versions.
      if (/^spansk123-v\d+$/.test(key)) {
        const old = await caches.open(key);
        for (const request of await old.keys()) {
          if (!request.url.startsWith(absolute('audio/diktat/')) && !request.url.startsWith(absolute('audio/lyttehistorier/'))) continue;
          const response = await old.match(request);
          if (response?.status === 200 && response.headers.get('content-type')?.startsWith('audio/')) await audioCache.put(request.url, response);
        }
      }
      await caches.delete(key);
    }
    await self.clients.claim();
    for (const client of await self.clients.matchAll()) client.postMessage({ type: 'APP_BUILD', build: APP_BUILD });
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'GET_APP_BUILD') event.source?.postMessage({ type: 'APP_BUILD', build: APP_BUILD });
});

async function audioResponse(request) {
  const cache = await caches.open(AUDIO_CACHE);
  const cached = await cache.match(request.url);
  if (!cached) {
    try { return await fetch(request); }
    catch { return new Response('Lydfilen er ikke lastet ned.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }); }
  }
  const range = request.headers.get('range');
  if (!range) return cached;
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  // Multi-range requests may legally receive the entire resource.
  if (!match || (!match[1] && !match[2])) return cached;
  const bytes = await cached.arrayBuffer();
  const start = match[1] ? Number(match[1]) : Math.max(0, bytes.byteLength - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), bytes.byteLength - 1) : bytes.byteLength - 1;
  if (start > end || start >= bytes.byteLength) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${bytes.byteLength}` } });
  const headers = new Headers(cached.headers);
  headers.set('Content-Range', `bytes ${start}-${end}/${bytes.byteLength}`);
  headers.set('Content-Length', String(end - start + 1));
  headers.set('Accept-Ranges', 'bytes');
  return new Response(bytes.slice(start, end + 1), { status: 206, headers });
}

async function networkFirstShell(request, isHtmlShell) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const response = await fetch(request, { cache: 'no-cache' });
    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    const expectedType = isHtmlShell ? 'text/html' : 'text/css';
    if (response.ok && !response.redirected && contentType.includes(expectedType)) {
      if (isHtmlShell) {
        const url = new URL(request.url);
        const scopeUrl = new URL(self.registration.scope);
        const relPath = url.pathname.startsWith(scopeUrl.pathname)
          ? url.pathname.slice(scopeUrl.pathname.length)
          : url.pathname;
        if (relPath === '' || relPath === 'index.html') {
          await cache.put(absolute('./'), response.clone());
          await cache.put(absolute('./index.html'), response.clone());
        } else {
          await cache.put(request, response.clone());
        }
      } else {
        await cache.put(absolute('./dist/tailwind.css'), response.clone());
      }
    }
    return response;
  } catch {
    const cached = isHtmlShell
      ? (await cache.match(request, { ignoreSearch: true }) || await cache.match(absolute('./index.html')))
      : (await cache.match(absolute('./dist/tailwind.css'), { ignoreSearch: true }) || await cache.match(request, { ignoreSearch: true }));
    if (cached && !(request.mode === 'navigate' && cached.redirected)) return cached;
    return new Response('Filen er ikke tilgjengelig uten nett.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const url = new URL(request.url);
  const pathname = url.pathname;
  // Authenticated school routes and licensed lesson packs are always network-only.
  // Never let the public offline app cache, replay, or intercept paywall redirects.
  if (pathname === '/school' || pathname.startsWith('/school/') || pathname === '/undervisning' || pathname.startsWith('/undervisning/') || pathname.startsWith('/api/') || pathname.startsWith('/auth/') || pathname.startsWith('/_vercel/')) return;
  if (request.url.startsWith(absolute('audio/diktat/')) || request.url.startsWith(absolute('audio/lyttehistorier/')) || request.url.startsWith(absolute('audio/uttale/refold-v1/')) || request.url.startsWith(absolute('audio/ord/'))) {
    event.respondWith(audioResponse(request));
    return;
  }
  const scopeUrl = new URL(self.registration.scope);
  const relPath = pathname.startsWith(scopeUrl.pathname) ? pathname.slice(scopeUrl.pathname.length) : pathname;
  const isHtmlShell = request.mode === 'navigate' || relPath === '' || relPath === 'index.html';
  const isCssShell = relPath === 'dist/tailwind.css';
  if (isHtmlShell || isCssShell) {
    event.respondWith(networkFirstShell(request, isHtmlShell));
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached && !(request.mode === 'navigate' && cached.redirected)) return cached;
    try { return await fetch(request); }
    catch {
      if (request.mode === 'navigate') return await cache.match(absolute('./index.html'));
      return new Response('Filen er ikke tilgjengelig uten nett.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  })());
});
