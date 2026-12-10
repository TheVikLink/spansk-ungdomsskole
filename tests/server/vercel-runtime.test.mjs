import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { FREE_SAMPLE_LESSON_IDS } from '../../src/domain/school-license.js';
import { buildVercelPublic } from '../../scripts/build-vercel-public.mjs';

test('Vercel config uses zero-Express static output + Node functions with native Edge redirects and headers', async () => {
  const config = JSON.parse(await readFile(new URL('../../vercel.json', import.meta.url), 'utf8'));
  assert.equal(config.framework, undefined, 'Express framework must be removed');
  assert.equal(config.outputDirectory, 'public');
  assert.equal(config.cleanUrls, false, 'cleanUrls must stay off so /laerer/index.html and /undervisning/<id>/index.html relative assets never break');
  assert.deepEqual(config.regions, ['arn1']);
  assert.equal(config.functions?.['api/undervisning.js']?.includeFiles, 'undervisning/**');

  const redirects = new Map((config.redirects || []).map((r) => [r.source, r]));
  for (const [src, dest] of [
    ['/eksamen', 'https://www.spanskeksamen.no/'],
    ['/eksamen/', 'https://www.spanskeksamen.no/'],
    ['/fsp6219', 'https://www.spanskeksamen.no/fsp6219'],
    ['/fsp6222', 'https://www.spanskeksamen.no/fsp6222'],
    ['/psp5830', 'https://www.spanskeksamen.no/psp5830'],
    ['/verbboyer', 'https://www.spanskeksamen.no/verbboyer'],
    ['/school', '/laerer/'],
    ['/skole', '/laerer/'],
    ['/personvern', '/privacy'],
    ['/besoksstatistikk', '/besoksstatistikk.html'],
  ]) {
    assert.equal(redirects.get(src)?.destination, dest, `expected redirect ${src} -> ${dest}`);
    assert.equal(redirects.get(src)?.permanent, true);
  }

  const rewrites = new Map((config.rewrites || []).map((r) => [r.source, r.destination]));
  assert.equal(rewrites.get('/api/license/:action'), '/api/license?action=:action');
  assert.equal(rewrites.get('/undervisning/:lessonId/:asset'), '/api/undervisning?lessonId=:lessonId&asset=:asset');
});

test('Vercel public build generates static trust pages, SEO files, and keeps private/exam files out of public CDN', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'spansk-vercel-build-'));
  const output = path.join(root, 'public-output');
  const put = async (relative, text = relative) => {
    const target = path.join(root, relative);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, text);
  };
  try {
    await Promise.all([
      put('index.html', '<h1>Local app</h1>'),
      put('manifest.webmanifest', '{}'),
      put('sw.js', 'self.test = true;'),
      put('eksamen/index.html', 'Eksamensverkstedet'),
      put('laerer/index.html', 'For lærere'),
      put('undervisning/index.html', 'Katalog'),
      put('dist/tailwind.css', 'body {}'),
      put('audio/ord/hola.mp3', 'audio'),
      put('audio/eksamen/q1.mp3', 'exam-audio'),
      put('audio/.DS_Store', 'desktop metadata'),
      put('README.md', 'internal'),
      put('.env', 'secret'),
      put('src/visitor-analytics-privacy.html', '<h1>Besøksstatistikk</h1>'),
      put('googleda8e06f12dba466d.html', 'verification'),
      put('images/og-image.png', 'png-bytes'),
    ]);

    await buildVercelPublic({ rootDir: root, outputDir: output });
    const files = async (dir, prefix = '') => {
      const nested = await Promise.all((await readdir(dir, { withFileTypes: true })).map((entry) => (
        entry.isDirectory() ? files(path.join(dir, entry.name), `${prefix}${entry.name}/`) : [`${prefix}${entry.name}`]
      )));
      return nested.flat();
    };
    const staged = (await files(output)).sort();
    assert.ok(staged.includes('about/index.html'));
    assert.ok(staged.includes('contact/index.html'));
    assert.ok(staged.includes('privacy/index.html'));
    assert.ok(staged.includes('404.html'));
    assert.ok(staged.includes('llms.txt'));
    assert.ok(staged.includes('sitemap.xml'));
    assert.ok(staged.includes('robots.txt'));
    assert.ok(staged.includes('favicon.ico'));
    assert.ok(staged.includes('audio/ord/hola.mp3'));
    assert.equal(staged.includes('eksamen/index.html'), false, 'eksamen/ must not be staged to spansk123.no');
    assert.equal(staged.includes('audio/eksamen/q1.mp3'), false, 'audio/eksamen/ must not be staged to spansk123.no');
    assert.equal(staged.includes('.env'), false);
    assert.equal(staged.includes('README.md'), false);

    // Check generated trust/SEO files quality and typography
    const sitemap = await readFile(path.join(output, 'sitemap.xml'), 'utf8');
    for (const expectedUrl of [
      'https://www.spansk123.no/',
      'https://www.spansk123.no/laerer/',
      'https://www.spansk123.no/undervisning/',
      'https://www.spansk123.no/about',
      'https://www.spansk123.no/contact',
      'https://www.spansk123.no/privacy',
      ...FREE_SAMPLE_LESSON_IDS.map((id) => `https://www.spansk123.no/undervisning/${id}/index.html`),
    ]) {
      assert.ok(sitemap.includes(`<loc>${expectedUrl}</loc>`), `expected ${expectedUrl} in sitemap.xml`);
    }
    assert.equal(sitemap.includes('/school'), false);
    assert.equal(sitemap.includes('/eksamen/'), false);

    for (const trustFile of ['about/index.html', 'contact/index.html', 'privacy/index.html']) {
      const html = await readFile(path.join(output, trustFile), 'utf8');
      assert.equal(html.includes('\u00b7'), false);
      assert.equal(html.includes('Undervisningspakken'), false);
      assert.equal(html.includes('under beløpsgrensen på 50 000'), false);
      assert.match(html, /#173a32/u);
    }

    const privacyHtml = await readFile(path.join(output, 'privacy/index.html'), 'utf8');
    assert.match(privacyHtml, /Google Drive/u);
    assert.match(privacyHtml, /OneDrive/u);
    assert.match(privacyHtml, /elev\.html/u);
    assert.equal(privacyHtml.includes('auth.dataporten.no'), false);

    const robots = await readFile(path.join(output, 'robots.txt'), 'utf8');
    assert.match(robots, /Sitemap: https:\/\/www\.spansk123\.no\/sitemap\.xml/u);
    assert.match(robots, /Disallow: \/api\//u);

    const llms = await readFile(path.join(output, 'llms.txt'), 'utf8');
    assert.match(llms, /ole@spansk123\.no/u);
    assert.equal(llms.includes('\u00b7'), false);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('service worker never fulfills navigate requests with a cached redirected response', async () => {
  const swSource = await readFile(new URL('../../sw.js', import.meta.url), 'utf8');
  assert.match(
    swSource,
    /if\s*\(\s*cached\s*&&\s*!\(\s*request\.mode\s*===\s*['"]navigate['"]\s*&&\s*cached\.redirected\s*\)\s*\)\s*return\s+cached;/u,
  );
});
