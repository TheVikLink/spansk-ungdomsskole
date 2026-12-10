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
      'eksamen-analytics.js',
      'exam-data.js',
      'verbboyer.js',
      'verbboyer-data.js',
      'pronunciation-recording.js',
      'exam-audio-manifest.json',
      'og-image.png',
      'about/index.html',
      'contact/index.html',
      'privacy/index.html',
      'fsp6219/index.html',
      'fsp6222/index.html',
      'psp5830/index.html',
      'verbboyer/index.html',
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
    assert.match(indexHtml, /href="https:\/\/www\.spansk123\.no\/laerer\/"/u);
    assert.match(indexHtml, /<script defer src="\/eksamen-analytics\.js" referrerpolicy="no-referrer"><\/script>/u);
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

    // Verify all text/HTML trust, SEO landing & discovery files contain no middle dots, numeric grades, or Feide clutter
    for (const rel of [
      'about/index.html',
      'contact/index.html',
      'privacy/index.html',
      'fsp6219/index.html',
      'fsp6222/index.html',
      'psp5830/index.html',
      'verbboyer/index.html',
      'verbboyer.js',
      '404.html',
      'llms.txt',
      'sitemap.xml',
      'robots.txt',
    ]) {
      const content = await readFile(path.join(out, rel), 'utf8');
      assert.equal(content.includes('\u00b7'), false, `${rel} must not contain middle dot U+00B7`);
      assert.equal(content.includes('Skolepakke med Feide'), false, `${rel} must not mention Skolepakke med Feide`);
      assert.equal(/karakterkompass/i.test(content), false, `${rel} must not contain Karakterkompass`);
      assert.equal(/\bkarakter\s+[1-6]/i.test(content), false, `${rel} must not contain numeric grade labels`);
      assert.equal(content.includes('speechSynthesis'), false, `${rel} must not contain speechSynthesis`);
    }

    // Verify dedicated SEO landing pages (FSP6219, FSP6222, PSP5830, verbboyer) have canonical, JSON-LD, crisp title/meta lengths, set counts, and strict level boundaries
    for (const [slug, expectedCode, expectedSpor, expectedSets] of [
      ['fsp6219', 'FSP6219', '/?spor=vgs-1', 6],
      ['fsp6222', 'FSP6222', '/?spor=vgs-2', 6],
      ['psp5830', 'PSP5830', '/?spor=vgs-3', 5],
    ]) {
      const html = await readFile(path.join(out, slug, 'index.html'), 'utf8');
      assert.match(html, new RegExp(`<link rel="canonical" href="${EKSAMEN_CANONICAL_ORIGIN}/${slug}">`, 'u'));
      const titleMatch = html.match(/<title>([^<]+)<\/title>/u);
      const descMatch = html.match(/<meta name="description" content="([^"]+)"/u);
      assert.ok(titleMatch && titleMatch[1].length <= 65, `expected <= 65 char title on /${slug}, got ${titleMatch?.[1]?.length}`);
      assert.ok(descMatch && descMatch[1].length >= 110 && descMatch[1].length <= 165, `expected 110..165 char description on /${slug}, got ${descMatch?.[1]?.length}`);
      assert.match(html, new RegExp(`<meta property="og:image" content="${EKSAMEN_CANONICAL_ORIGIN}/og-image\\.png">`, 'u'));
      assert.ok(html.includes(expectedCode), `expected ${expectedCode} in /${slug}`);
      assert.ok(html.includes(expectedSpor), `expected deep link ${expectedSpor} in /${slug}`);
      assert.ok(html.includes(`${expectedSets} komplette øvingssett for ${expectedCode}`), `expected ${expectedSets} sets heading in /${slug}`);
      const setCardCount = (html.match(/class="seo-set-card"/g) || []).length;
      assert.equal(setCardCount, expectedSets, `expected ${expectedSets} .seo-set-card elements in /${slug}, got ${setCardCount}`);
      const pageLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/u);
      assert.ok(pageLdMatch, `expected JSON-LD in /${slug}`);
      const pageLd = JSON.parse(pageLdMatch[1]);
      assert.ok(pageLd['@graph'].some((n) => n['@type'] === 'BreadcrumbList'));
      assert.ok(pageLd['@graph'].some((n) => n['@type'] === 'LearningResource'));
      assert.ok(pageLd['@graph'].some((n) => n['@type'] === 'FAQPage'));
    }

    const aboutHtml = await readFile(path.join(out, 'about', 'index.html'), 'utf8');
    assert.ok(aboutHtml.includes('FSP6219):</strong> 6 oppgavesett'), 'expected 6 oppgavesett for FSP6219 on /about');
    assert.ok(aboutHtml.includes('FSP6222):</strong> 6 oppgavesett'), 'expected 6 oppgavesett for FSP6222 on /about');
    const llmsTxt = await readFile(path.join(out, 'llms.txt'), 'utf8');
    assert.ok(llmsTxt.includes('VGS Spanish I (?spor=vgs-1):** 6 exam sets'), 'expected 6 exam sets for VGS Spanish I in llms.txt');
    assert.ok(llmsTxt.includes('VGS Spanish II (?spor=vgs-2):** 6 exam sets'), 'expected 6 exam sets for VGS Spanish II in llms.txt');

    // Verify title & meta description length hygiene on homepage, /verbboyer, and trust pages, plus noindex on 404.html
    for (const rel of ['index.html', 'verbboyer/index.html', 'about/index.html', 'contact/index.html', 'privacy/index.html']) {
      const html = await readFile(path.join(out, rel), 'utf8');
      const titleMatch = html.match(/<title>([^<]+)<\/title>/u);
      const descMatch = html.match(/<meta name="description" content="([^"]+)"/u);
      assert.ok(titleMatch && titleMatch[1].length <= 65, `expected <= 65 char title on ${rel}, got ${titleMatch?.[1]?.length}`);
      assert.ok(descMatch && descMatch[1].length >= 100 && descMatch[1].length <= 165, `expected 100..165 char description on ${rel}, got ${descMatch?.[1]?.length}`);
      assert.match(html, new RegExp(`<meta property="og:image" content="${EKSAMEN_CANONICAL_ORIGIN}/og-image\\.png">`, 'u'));
      assert.match(html, /<script defer src="\/eksamen-analytics\.js" referrerpolicy="no-referrer"><\/script>/u, `expected analytics loader on ${rel}`);
    }
    const notFoundHtml = await readFile(path.join(out, '404.html'), 'utf8');
    assert.match(notFoundHtml, /<meta name="robots" content="noindex,follow">/u);
    assert.equal(notFoundHtml.includes('<link rel="canonical"'), false, '404.html must not emit a self-canonical tag');
    assert.equal(notFoundHtml.includes('/eksamen-analytics.js'), false, '404.html must not load analytics');

    // FSP6222 stays strictly on A2 (never lists subjuntivo / pluscuamperfecto drills)
    const fsp6222Html = (await readFile(path.join(out, 'fsp6222', 'index.html'), 'utf8')).toLowerCase();
    assert.equal(fsp6222Html.includes('subjuntivo'), false, '/fsp6222 must not mention subjuntivo');
    assert.equal(fsp6222Html.includes('pluscuamperfecto'), false, '/fsp6222 must not mention pluscuamperfecto');
    assert.equal(fsp6222Html.includes('pluskvamperfektum'), false, '/fsp6222 must not mention pluskvamperfektum');

    // Verify open Spanish verb conjugator (/verbboyer) and its generated 78-verb x 13-tense dataset
    const verbHtml = await readFile(path.join(out, 'verbboyer', 'index.html'), 'utf8');
    assert.match(verbHtml, new RegExp(`<link rel="canonical" href="${EKSAMEN_CANONICAL_ORIGIN}/verbboyer">`, 'u'));
    assert.ok(verbHtml.includes('class="table-wrapper"'), 'expected responsive table-wrapper in /verbboyer');
    assert.ok(verbHtml.includes('<script src="/verbboyer-data.js" defer></script>'));
    assert.ok(verbHtml.includes('<script src="/verbboyer.js" defer></script>'));
    const verbDataSource = await readFile(path.join(out, 'verbboyer-data.js'), 'utf8');
    const verbSandbox = { window: {} };
    vm.runInNewContext(verbDataSource, verbSandbox);
    const verbData = verbSandbox.window.VERBBOYER_DATA;
    assert.equal(verbData.totalVerbs, 78, 'expected all 78 verbs in verbboyer-data.js');
    const serVerb = verbData.verbs.find((v) => v.infinitive === 'ser');
    assert.ok(serVerb, 'expected ser in verbboyer-data.js');
    assert.equal(Object.keys(serVerb.tenses).length, 13, 'expected all 13 tenses for ser');
    assert.equal(serVerb.tenses.presente[0].form, 'soy');
    assert.equal(serVerb.tenses.indefinido[0].form, 'fui');
    assert.equal(serVerb.tenses.imperfectoSubjuntivo[0].form, 'fuera / fuese');
    assert.ok(serVerb.searchIndex.includes('fui'), 'expected conjugated form fui in searchIndex');

    const privacyHtml = await readFile(path.join(out, 'privacy/index.html'), 'utf8');
    assert.match(privacyHtml, /https:\/\/www\.spanskeksamen\.no\//u);
    assert.match(privacyHtml, /Udirs råd/u);
    assert.match(privacyHtml, /Vercel Web Analytics/u);
    assert.match(privacyHtml, /Global Privacy Control/u);

    const sitemap = await readFile(path.join(out, 'sitemap.xml'), 'utf8');
    for (const expectedUrl of [
      `${EKSAMEN_CANONICAL_ORIGIN}/`,
      `${EKSAMEN_CANONICAL_ORIGIN}/fsp6219`,
      `${EKSAMEN_CANONICAL_ORIGIN}/fsp6222`,
      `${EKSAMEN_CANONICAL_ORIGIN}/psp5830`,
      `${EKSAMEN_CANONICAL_ORIGIN}/verbboyer`,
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
    assert.match(csp, /connect-src 'self'/u);
    for (const htmlRoute of ['/', '/index.html', '/about', '/contact', '/privacy', '/fsp6219', '/fsp6222', '/psp5830', '/verbboyer']) {
      const routeHeader = vercelConfig.headers.find((h) => h.source === htmlRoute);
      assert.ok(routeHeader, `expected CSP header block for ${htmlRoute} in eksamen-site/vercel.json`);
      const routeCsp = routeHeader.headers.find((h) => h.key === 'Content-Security-Policy')?.value || '';
      assert.match(routeCsp, /connect-src 'self'/u, `expected connect-src 'self' on ${htmlRoute}`);
    }
    const analyticsAssetHeader = vercelConfig.headers.find((h) => h.source === '/eksamen-analytics.js');
    assert.ok(analyticsAssetHeader, 'expected Cache-Control header block for /eksamen-analytics.js');
  } finally {
    await rm(tempDir, { recursive: true, force: true });
  }
});
