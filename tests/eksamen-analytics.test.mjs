import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../eksamen/eksamen-analytics.js', import.meta.url), 'utf8');

function run({
  url = 'https://www.spanskeksamen.no/?spor=vgs-2&fbclid=private#draft',
  referrer = '',
  navigator = {},
  stored = null,
  storageThrows = false,
} = {}) {
  const scripts = [];
  const context = vm.createContext({
    URL,
    window: {},
    location: new URL(url),
    navigator,
    localStorage: {
      getItem(key) {
        assert.equal(key, '__va_attribution');
        if (storageThrows) throw new Error('blocked');
        return stored;
      },
    },
    document: {
      referrer,
      createElement: () => ({}),
      head: { appendChild: (script) => scripts.push(script) },
    },
  });
  vm.runInContext(source, context);
  return { context, scripts, hook: context.window.vaq?.[0]?.[1] };
}

test('loads on allowed spanskeksamen.no HTTPS routes and sanitizes one permitted pageview', () => {
  for (const [inputUrl, expectedCanonical] of [
    ['https://www.spanskeksamen.no/?spor=vgs-2&session_id=cs_secret#answer', 'https://www.spanskeksamen.no/'],
    ['https://www.spanskeksamen.no/index.html?kode=secret', 'https://www.spanskeksamen.no/'],
    ['https://www.spanskeksamen.no/10-trinn?ref=gsc', 'https://www.spanskeksamen.no/10-trinn'],
    ['https://www.spanskeksamen.no/verbboyer?verb=ser&niva=vgs', 'https://www.spanskeksamen.no/verbboyer'],
    ['https://www.spanskeksamen.no/fsp6219/', 'https://www.spanskeksamen.no/fsp6219'],
    ['https://www.spanskeksamen.no/fsp6222', 'https://www.spanskeksamen.no/fsp6222'],
    ['https://www.spanskeksamen.no/psp5830', 'https://www.spanskeksamen.no/psp5830'],
    ['https://www.spanskeksamen.no/skole', 'https://www.spanskeksamen.no/skole'],
    ['https://www.spanskeksamen.no/about', 'https://www.spanskeksamen.no/about'],
    ['https://www.spanskeksamen.no/contact', 'https://www.spanskeksamen.no/contact'],
    ['https://www.spanskeksamen.no/privacy', 'https://www.spanskeksamen.no/privacy'],
    ['https://spanskeksamen.no/fsp6222?fbclid=123', 'https://spanskeksamen.no/fsp6222'],
  ]) {
    const { context, scripts, hook } = run({ url: inputUrl, referrer: 'https://www.google.com/' });
    assert.equal(scripts.length, 1, inputUrl);
    assert.equal(scripts[0].src, '/_vercel/insights/script.js');
    assert.equal(scripts[0].referrerPolicy, 'no-referrer');
    const event = hook({ type: 'pageview', url: inputUrl, payload: { answer: 'private' } });
    assert.equal(JSON.stringify(event), JSON.stringify({ type: 'pageview', url: expectedCanonical }));
    assert.equal(hook({ type: 'pageview', url: expectedCanonical }), null);
    vm.runInContext(source, context);
    assert.equal(scripts.length, 1);
  }
});

test('rejects custom events, API routes and cross-origin URLs without consuming the permitted view', () => {
  const { hook } = run({ url: 'https://www.spanskeksamen.no/fsp6222' });
  for (const event of [
    null,
    {},
    { type: 'event', payload: { name: 'checkout' } },
    { type: 'pageview', url: 'https://www.spanskeksamen.no/api/exam-content' },
    { type: 'pageview', url: 'https://www.spanskeksamen.no/unknown-404' },
    { type: 'pageview', url: 'https://evil.test/fsp6222' },
    { type: 'pageview', url: 'invalid' },
  ]) {
    assert.equal(hook(event), null);
  }
  assert.equal(
    JSON.stringify(hook({ type: 'pageview', url: 'https://www.spanskeksamen.no/fsp6222?session_id=secret' })),
    JSON.stringify({ type: 'pageview', url: 'https://www.spanskeksamen.no/fsp6222' }),
  );
});

test('does not load on preview, local, HTTP, lookalike hosts or non-allowlisted paths', () => {
  for (const url of [
    'https://www.spansk123.no/',
    'https://spanskeksamen-www.vercel.app/',
    'https://www.spanskeksamen.no.evil.test/',
    'http://www.spanskeksamen.no/',
    'http://localhost:3000/',
    'file:///tmp/index.html',
    'https://www.spanskeksamen.no/api/exam-pass',
    'https://www.spanskeksamen.no/404.html',
  ]) {
    assert.equal(run({ url }).scripts.length, 0, url);
  }
});

test('respects privacy signals, offline, unavailable storage and existing identity attribution', () => {
  for (const navigator of [{ globalPrivacyControl: true }, { doNotTrack: '1' }, { onLine: false }]) {
    assert.equal(run({ navigator }).scripts.length, 0);
  }
  assert.equal(run({ stored: '{"userId":"private"}' }).scripts.length, 0);
  assert.equal(run({ storageThrows: true }).scripts.length, 0);
});

test('allows safe root external referrers and same-origin public referrers, but fails closed on sensitive referrers', () => {
  for (const referrer of [
    'https://school.test/student/name',
    'https://facebook.com/?token=private',
    'https://facebook.com/#private',
    'https://private:secret@facebook.com/',
    'https://www.spanskeksamen.no/api/private',
    'https://www.spanskeksamen.no/fsp6222?session_id=secret',
    'not a URL',
    'file:///private',
  ]) {
    assert.equal(run({ referrer }).scripts.length, 0, referrer);
  }
  for (const referrer of [
    '',
    'https://www.google.com/',
    'https://www.facebook.com/',
    'https://l.facebook.com/',
    'https://www.spansk123.no/',
    'https://www.spanskeksamen.no/fsp6219',
    'https://www.spanskeksamen.no/verbboyer',
  ]) {
    assert.equal(run({ referrer }).scripts.length, 1, referrer);
  }
});
