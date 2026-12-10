import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

function makeQuotaError() {
  const err = new Error('Storage quota exceeded');
  err.name = 'QuotaExceededError';
  err.code = 22;
  return err;
}

function createSwHarness({
  initialCaches = {},
  fetchImpl = async () => new Response('ok', { status: 200 }),
  putHook = null,
  addAllHook = null,
} = {}) {
  const listeners = new Map();
  const store = new Map();
  for (const [name, entries] of Object.entries(initialCaches)) {
    const map = new Map();
    for (const [url, res] of Object.entries(entries)) {
      map.set(url, res);
    }
    store.set(name, map);
  }

  let claimed = false;
  const postedMessages = [];

  const getCacheMap = (name) => {
    if (!store.has(name)) store.set(name, new Map());
    return store.get(name);
  };

  const makeCacheApi = (name) => ({
    async keys() {
      return [...getCacheMap(name).keys()].map((url) => new Request(url));
    },
    async match(reqOrUrl) {
      const key = typeof reqOrUrl === 'string' ? reqOrUrl : reqOrUrl.url;
      const hit = getCacheMap(name).get(key);
      return hit || undefined;
    },
    async put(reqOrUrl, response) {
      const key = typeof reqOrUrl === 'string' ? reqOrUrl : reqOrUrl.url;
      if (putHook) await putHook(name, key, response, store);
      getCacheMap(name).set(key, response);
    },
    async addAll(requests) {
      if (addAllHook) await addAllHook(name, requests, store);
      for (const req of requests) {
        const res = await fetchImpl(req);
        await this.put(req, res);
      }
    },
    async delete(reqOrUrl) {
      const key = typeof reqOrUrl === 'string' ? reqOrUrl : reqOrUrl.url;
      return getCacheMap(name).delete(key);
    },
  });

  const cachesMock = {
    async open(name) {
      getCacheMap(name);
      return makeCacheApi(name);
    },
    async keys() {
      return [...store.keys()];
    },
    async delete(name) {
      return store.delete(name);
    },
  };

  const selfMock = {
    registration: { scope: 'https://www.spansk123.no/' },
    addEventListener(type, fn) {
      listeners.set(type, fn);
    },
    async skipWaiting() {},
    clients: {
      async claim() {
        claimed = true;
      },
      async matchAll() {
        return [{ postMessage: (msg) => postedMessages.push(msg) }];
      },
    },
  };

  const sandbox = {
    self: selfMock,
    caches: cachesMock,
    fetch: fetchImpl,
    Request,
    Response,
    Headers,
    Blob,
    URL,
  };

  return {
    sandbox,
    store,
    getClaimed: () => claimed,
    postedMessages,
    async load() {
      const code = await readFile('sw.js', 'utf8');
      vm.runInNewContext(code, sandbox, { filename: 'sw.js' });
    },
    async dispatchLifecycle(type) {
      const fn = listeners.get(type);
      assert.equal(typeof fn, 'function', `expected ${type} listener`);
      let pending;
      fn({ waitUntil(p) { pending = p; } });
      await pending;
    },
    async dispatchFetch(request) {
      const fn = listeners.get('fetch');
      assert.equal(typeof fn, 'function', 'expected fetch listener');
      let responded = null;
      fn({
        request,
        respondWith(p) { responded = p; },
      });
      return responded ? await responded : null;
    },
  };
}

test('sw.js audioResponse serves 206 byte ranges using blob.slice without arrayBuffer copies', async () => {
  const payload = '0123456789ABCDEF';
  const audioUrl = 'https://www.spansk123.no/audio/lyttehistorier/a1-demo.mp3';
  let arrayBufferCalled = 0;
  let blobSliceCalled = 0;

  const makeCachedAudioResponse = () => ({
    status: 200,
    headers: new Headers({ 'Content-Type': 'audio/mpeg' }),
    async arrayBuffer() {
      arrayBufferCalled += 1;
      throw new Error('arrayBuffer() must not be used for audio range slicing');
    },
    async blob() {
      const realBlob = new Blob([payload], { type: 'audio/mpeg' });
      const origSlice = realBlob.slice.bind(realBlob);
      return {
        size: realBlob.size,
        slice(start, end, type) {
          blobSliceCalled += 1;
          return origSlice(start, end, type);
        },
      };
    },
  });

  const harness = createSwHarness({
    initialCaches: {
      'spansk123-audio-v1': {
        [audioUrl]: makeCachedAudioResponse(),
      },
    },
  });
  await harness.load();

  // Explicit byte range: bytes=2-5 -> "2345"
  const resRange = await harness.dispatchFetch(new Request(audioUrl, { headers: { Range: 'bytes=2-5' } }));
  assert.equal(resRange.status, 206);
  assert.equal(resRange.headers.get('content-range'), 'bytes 2-5/16');
  assert.equal(resRange.headers.get('content-length'), '4');
  assert.equal(resRange.headers.get('accept-ranges'), 'bytes');
  assert.equal(await resRange.text(), '2345');

  // Suffix range: bytes=-4 -> "CDEF"
  const resSuffix = await harness.dispatchFetch(new Request(audioUrl, { headers: { Range: 'bytes=-4' } }));
  assert.equal(resSuffix.status, 206);
  assert.equal(resSuffix.headers.get('content-range'), 'bytes 12-15/16');
  assert.equal(await resSuffix.text(), 'CDEF');

  // Out-of-bounds range -> 416
  const res416 = await harness.dispatchFetch(new Request(audioUrl, { headers: { Range: 'bytes=100-200' } }));
  assert.equal(res416.status, 416);
  assert.equal(res416.headers.get('content-range'), 'bytes */16');

  assert.equal(arrayBufferCalled, 0, 'audioResponse must use blob.slice, never cached.arrayBuffer()');
  assert.equal(blobSliceCalled, 2, 'expected blob.slice to be used for both 206 responses');
});

test('sw.js networkFirstShell survives QuotaExceededError on cache.put and prunes old shell caches', async () => {
  const htmlUrl = 'https://www.spansk123.no/';
  const harness = createSwHarness({
    initialCaches: {
      'spansk123-shell-oldbuild123': { 'https://www.spansk123.no/index.html': new Response('old') },
      'spansk123-audio-v1': { 'https://www.spansk123.no/audio/ord/hola.mp3': new Response('mp3') },
    },
    fetchImpl: async () => new Response('<!doctype html><html>live</html>', {
      status: 200,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    }),
    putHook: async (cacheName) => {
      if (cacheName.startsWith('spansk123-shell-')) {
        throw makeQuotaError();
      }
    },
  });
  await harness.load();

  const res = await harness.dispatchFetch(new Request(htmlUrl));
  assert.equal(res.status, 200, 'live network response must still succeed on QuotaExceededError');
  assert.equal(await res.text(), '<!doctype html><html>live</html>');
  assert.equal(harness.store.has('spansk123-shell-oldbuild123'), false, 'old shell cache should be pruned on quota pressure');
  assert.equal(harness.store.has('spansk123-audio-v1'), true, 'audio cache must be preserved');
});

test('sw.js install prunes old shell caches and retries after QuotaExceededError', async () => {
  let attempts = 0;
  const harness = createSwHarness({
    initialCaches: {
      'spansk123-shell-stale1': { 'https://www.spansk123.no/index.html': new Response('stale') },
      'spansk123-audio-v1': { 'https://www.spansk123.no/audio/ord/hola.mp3': new Response('mp3') },
    },
    fetchImpl: async (req) => new Response('asset', {
      status: 200,
      headers: { 'Content-Type': req.url.endsWith('.css') ? 'text/css' : 'text/html' },
    }),
    addAllHook: async () => {
      attempts += 1;
      if (attempts === 1) throw makeQuotaError();
    },
  });
  await harness.load();
  await harness.dispatchLifecycle('install');

  assert.equal(attempts, 2, 'install should retry once after pruning old shell caches');
  assert.equal(harness.store.has('spansk123-shell-stale1'), false);
  assert.equal(harness.store.has('spansk123-audio-v1'), true);
});

test('sw.js activate finishes claiming clients even when legacy audio migration hits QuotaExceededError', async () => {
  const legacyAudioUrl = 'https://www.spansk123.no/audio/diktat/test.mp3';
  const harness = createSwHarness({
    initialCaches: {
      'spansk123-v4': {
        [legacyAudioUrl]: new Response('mp3', { status: 200, headers: { 'Content-Type': 'audio/mpeg' } }),
      },
      'spansk123-shell-old': { 'https://www.spansk123.no/index.html': new Response('old') },
    },
    putHook: async (cacheName) => {
      if (cacheName === 'spansk123-audio-v1') throw makeQuotaError();
    },
  });
  await harness.load();
  await harness.dispatchLifecycle('activate');

  assert.equal(harness.getClaimed(), true, 'activate must still claim clients on quota error');
  assert.equal(harness.store.has('spansk123-v4'), false, 'legacy cache should still be deleted');
  assert.equal(harness.store.has('spansk123-shell-old'), false, 'old shell cache should still be deleted');
  assert.equal(harness.postedMessages.length, 1);
});

test('audio players set crossOrigin before src on HTTP(S) to prevent Safari CORS mismatch', async () => {
  const pronUi = await readFile('src/pronunciation-ui.js', 'utf8');
  const pronCrossIdx = pronUi.indexOf("audio.crossOrigin = 'anonymous'");
  const pronSrcIdx = pronUi.indexOf('audio.src = item.audio[role]');
  assert.ok(pronCrossIdx > 0 && pronSrcIdx > pronCrossIdx, 'src/pronunciation-ui.js must set audio.crossOrigin before audio.src');

  const indexHtml = await readFile('index.html', 'utf8');
  const wordFnStart = indexHtml.indexOf('function playApprovedWordAudio(');
  const wordFnEnd = indexHtml.indexOf('function renderApprovedAudioRowHtml(', wordFnStart);
  const wordFnSlice = indexHtml.slice(wordFnStart, wordFnEnd > wordFnStart ? wordFnEnd : wordFnStart + 3000);
  const wordCrossIdx = wordFnSlice.indexOf("audio.crossOrigin = 'anonymous'");
  const wordSrcIdx = wordFnSlice.indexOf('audio.src = audioPath');
  assert.ok(wordCrossIdx > 0 && wordSrcIdx > wordCrossIdx, 'playApprovedWordAudio must set audio.crossOrigin before audio.src');
});
