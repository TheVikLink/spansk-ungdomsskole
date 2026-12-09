import test from 'node:test';
import assert from 'node:assert/strict';
import { access, mkdtemp, readFile, rm } from 'node:fs/promises';
import { constants } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { buildEksamenSite, EKSAMEN_CANONICAL_ORIGIN } from '../scripts/build-eksamen-site.mjs';

test('buildEksamenSite stages a complete standalone spanskeksamen.no static bundle with valid audio, SEO, and zero middle dots', async () => {
  const tempDir = await mkdtemp(path.join(os.tmpdir(), 'spanskeksamen-site-'));
  try {
    const out = await buildEksamenSite({ outputDir: tempDir });

    const requiredRelativePaths = [
      'index.html',
      'eksamen.css',
      'eksamen.js',
      'exam-data.js',
      'pronunciation-recording.js',
      'exam-audio-manifest.json',
      'og-image.png',
      'about/index.html',
      'contact/index.html',
      'privacy/index.html',
      '404.html',
      'llms.txt',
      'sitemap.xml',
      'robots.txt',
    ];
    for (const rel of requiredRelativePaths) {
      await access(path.join(out, rel), constants.R_OK);
    }
    const [stagedOg, sourceEksamenOg] = await Promise.all([
      readFile(path.join(out, 'og-image.png')),
      readFile(path.resolve('images/og-eksamen.png')),
    ]);
    assert.equal(Buffer.compare(stagedOg, sourceEksamenOg), 0, 'spanskeksamen.no must stage dedicated images/og-eksamen.png');

    const indexHtml = await readFile(path.join(out, 'index.html'), 'utf8');
    assert.match(indexHtml, new RegExp(`<link rel="canonical" href="${EKSAMEN_CANONICAL_ORIGIN}/">`, 'u'));
    assert.match(indexHtml, /href="\/" aria-current="page">Spanskeksamen\.no<\/a>/u);
    assert.equal(indexHtml.includes('Skolepakke med Feide'), false);
    assert.equal(indexHtml.includes('\u00b7'), false);

    const ldMatch = indexHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/u);
    assert.ok(ldMatch, 'expected JSON-LD block in spanskeksamen.no index.html');
    const ldJson = JSON.parse(ldMatch[1]);
    const org = ldJson['@graph'].find((n) => n['@type'] === 'Organization');
    const app = ldJson['@graph'].find((n) => n['@type'] === 'SoftwareApplication');
    assert.equal(org?.taxID, 'NO 930 687 758');
    assert.equal(app?.url, `${EKSAMEN_CANONICAL_ORIGIN}/`);
    assert.equal(app?.offers?.[0]?.price, '0');

    // Verify all text/HTML trust & discovery files contain no middle dots and no Feide/ungdomsskole clutter
    for (const rel of ['about/index.html', 'contact/index.html', 'privacy/index.html', '404.html', 'llms.txt', 'sitemap.xml', 'robots.txt']) {
      const content = await readFile(path.join(out, rel), 'utf8');
      assert.equal(content.includes('\u00b7'), false, `${rel} must not contain middle dot U+00B7`);
      assert.equal(content.includes('Skolepakke med Feide'), false, `${rel} must not mention Skolepakke med Feide`);
    }

    const privacyHtml = await readFile(path.join(out, 'privacy/index.html'), 'utf8');
    assert.match(privacyHtml, /https:\/\/www\.spanskeksamen\.no\//u);
    assert.match(privacyHtml, /Udirs råd/u);

    const sitemap = await readFile(path.join(out, 'sitemap.xml'), 'utf8');
    for (const expectedUrl of [
      `${EKSAMEN_CANONICAL_ORIGIN}/`,
      `${EKSAMEN_CANONICAL_ORIGIN}/about`,
      `${EKSAMEN_CANONICAL_ORIGIN}/contact`,
      `${EKSAMEN_CANONICAL_ORIGIN}/privacy`,
      `${EKSAMEN_CANONICAL_ORIGIN}/llms.txt`,
    ]) {
      assert.ok(sitemap.includes(`<loc>${expectedUrl}</loc>`), `expected ${expectedUrl} in spanskeksamen.no sitemap.xml`);
    }

    // Verify every single audioSrc in exam-data.js resolves from root / to an existing file in dist/
    const examDataSource = await readFile(path.join(out, 'exam-data.js'), 'utf8');
    const sandbox = {};
    sandbox.window = sandbox;
    sandbox.globalThis = sandbox;
    vm.runInNewContext(examDataSource, sandbox);
    const examData = sandbox.EXAM_WORKSHOP_DATA;
    assert.ok(examData?.tracks, 'expected EXAM_WORKSHOP_DATA.tracks');
    const audioPaths = [];
    const walk = (node) => {
      if (!node || typeof node !== 'object') return;
      if (typeof node.audioSrc === 'string') audioPaths.push(node.audioSrc);
      for (const value of Object.values(node)) walk(value);
    };
    walk(examData);
    assert.ok(audioPaths.length >= 30, `expected >= 30 exam audio paths, got ${audioPaths.length}`);
    for (const relSrc of audioPaths) {
      const resolvedUrl = new URL(relSrc, `${EKSAMEN_CANONICAL_ORIGIN}/`);
      const fileOnDisk = path.join(out, resolvedUrl.pathname.replace(/^\/+/u, ''));
      await access(fileOnDisk, constants.R_OK);
    }

    // Verify eksamen-site/vercel.json is valid and sets strict CSP + cleanUrls
    const vercelConfig = JSON.parse(await readFile(path.resolve('eksamen-site/vercel.json'), 'utf8'));
    assert.equal(vercelConfig.cleanUrls, true);
    assert.equal(vercelConfig.outputDirectory, 'dist');
    assert.equal(vercelConfig.installCommand, '');
    const htmlHeaderBlock = vercelConfig.headers.find((h) => h.source.includes('index.html'));
    const csp = htmlHeaderBlock?.headers?.find((h) => h.key === 'Content-Security-Policy')?.value || '';
    assert.match(csp, /script-src 'self'/u);
    assert.match(csp, /media-src 'self' blob:/u);
  } finally {
    await rm(tempDir, { recursive: true, force: true });
  }
});
