import test from 'node:test';
import assert from 'node:assert/strict';
import { access, mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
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
      'exam-audio-manifest.json',
      'og-image.png',
      'about/index.html',
      'contact/index.html',
      'privacy/index.html',
      '10-trinn/index.html',
      'skole/index.html',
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
    const assetFiles = await readdir(path.join(out, 'assets'));
    const findAsset = (prefix, ext) => {
      const re = new RegExp(`^${prefix}\\.[0-9a-f]{8}\\.${ext}$`, 'u');
      const match = assetFiles.find((name) => re.test(name));
      assert.ok(match, `expected content-hashed asset matching ${re} in assets/, got ${assetFiles.join(', ')}`);
      return match;
    };
    const cssAsset = findAsset('eksamen', 'css');
    const eksamenJsAsset = findAsset('eksamen', 'js');
    const analyticsJsAsset = findAsset('eksamen-analytics', 'js');
    const recordingJsAsset = findAsset('pronunciation-recording', 'js');
    const examBootJsAsset = findAsset('exam-boot', 'js');
    const verbboyerJsAsset = findAsset('verbboyer', 'js');
    const verbboyerDataJsAsset = findAsset('verbboyer-data', 'js');
    const vgs1ChunkAsset = findAsset('track-vgs-1', 'json');
    const vgs2ChunkAsset = findAsset('track-vgs-2', 'json');
    const vgs3ChunkAsset = findAsset('track-vgs-3', 'json');
    const tiderChunkAsset = findAsset('track-tider', 'json');

    const [stagedOg, sourceEksamenOg] = await Promise.all([
      readFile(path.join(out, 'og-image.png')),
      readFile(path.resolve('images/og-eksamen.png')),
    ]);
    assert.equal(Buffer.compare(stagedOg, sourceEksamenOg), 0, 'spanskeksamen.no must stage dedicated images/og-eksamen.png');

    const indexHtml = await readFile(path.join(out, 'index.html'), 'utf8');
    assert.match(indexHtml, new RegExp(`<link rel="canonical" href="${EKSAMEN_CANONICAL_ORIGIN}/">`, 'u'));
    assert.match(indexHtml, /href="\/" aria-current="page">Spanskeksamen\.no<\/a>/u);
    assert.match(indexHtml, /href="https:\/\/www\.spansk123\.no\/laerer\/"/u);
    assert.ok(indexHtml.includes(`<link rel="stylesheet" href="/assets/${cssAsset}">`), 'expected hashed stylesheet in index.html');
    assert.ok(indexHtml.includes(`<script src="/assets/${examBootJsAsset}" defer></script>`), 'expected hashed exam-boot script in index.html');
    assert.ok(indexHtml.includes(`<script src="/assets/${recordingJsAsset}" defer></script>`), 'expected hashed recording script in index.html');
    assert.ok(indexHtml.includes(`<script src="/assets/${eksamenJsAsset}" defer></script>`), 'expected hashed eksamen script in index.html');
    assert.ok(indexHtml.includes(`<script defer src="/assets/${analyticsJsAsset}" referrerpolicy="no-referrer"></script>`), 'expected hashed analytics script in index.html');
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
    assert.equal(app?.offers?.[1]?.price, '4995');

    // Verify all text/HTML trust, SEO landing & discovery files contain no middle dots, numeric grades, or Feide clutter
    for (const rel of [
      'about/index.html',
      'contact/index.html',
      'privacy/index.html',
      '10-trinn/index.html',
      'skole/index.html',
      'fsp6219/index.html',
      'fsp6222/index.html',
      'psp5830/index.html',
      'verbboyer/index.html',
      `assets/${verbboyerJsAsset}`,
      '404.html',
      'llms.txt',
      'sitemap.xml',
      'robots.txt',
    ]) {
      const content = await readFile(path.join(out, rel), 'utf8');
      assert.equal(content.includes('\u00b7'), false, `${rel} must not contain middle dot U+00B7`);
      assert.equal(content.includes('Skolepakke med Feide'), false, `${rel} must not mention Skolepakke med Feide`);
      assert.equal(content.includes('eks. mva.'), false, `${rel} must not contain eks. mva.`);
      assert.equal(/karakterkompass/i.test(content), false, `${rel} must not contain Karakterkompass`);
      assert.equal(/\bkarakter\s+[1-6]/i.test(content), false, `${rel} must not contain numeric grade labels`);
      assert.equal(content.includes('speechSynthesis'), false, `${rel} must not contain speechSynthesis`);
    }

    // Verify dedicated SEO landing pages (FSP6219, FSP6222, PSP5830) have canonical, JSON-LD, crisp title/meta lengths, set counts, and accurate freemium wording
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
      assert.ok(html.includes('1. mars 2027'), `expected 1. mars 2027 winter-test timeline in /${slug}`);
      assert.ok(html.includes('Alltid gratis'), `expected Alltid gratis badge on Set 1 in /${slug}`);
      assert.equal(html.includes('100 % gratis'), false, `/${slug} must not claim 100 % gratis`);
      assert.equal(html.includes('Alle oppgavesettene under er åpne gratis'), false, `/${slug} must not claim all sets are permanently free`);
      assert.equal(html.includes('mens vi finpusser oppgavebanken'), false, `/${slug} must not include unfinished beta wording`);
      assert.ok(html.includes('class="proof-preview-grid"'), `expected Svarløft proof preview on /${slug}`);
      assert.ok(html.includes(`href="${expectedSpor}#section-lesing"`), `expected direct Sett 1 deep link on /${slug}`);
      assert.ok(html.includes('class="seo-set-card is-clickable"'), `expected clickable Sett 1 card on /${slug}`);
      const setCardCount = (html.match(/class="seo-set-card(?:\s+is-clickable)?"/g) || []).length;
      assert.equal(setCardCount, expectedSets, `expected ${expectedSets} .seo-set-card elements in /${slug}, got ${setCardCount}`);
      const pageLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/u);
      assert.ok(pageLdMatch, `expected JSON-LD in /${slug}`);
      const pageLd = JSON.parse(pageLdMatch[1]);
      assert.ok(pageLd['@graph'].some((n) => n['@type'] === 'BreadcrumbList'));
      const learningResource = pageLd['@graph'].find((n) => n['@type'] === 'LearningResource');
      assert.ok(learningResource);
      assert.equal(learningResource.isAccessibleForFree, undefined, `/${slug} JSON-LD must not set isAccessibleForFree: true`);
      assert.ok(pageLd['@graph'].some((n) => n['@type'] === 'FAQPage'));
    }

    // Verify dedicated 10. trinn muntlig SEO landing page (/10-trinn)
    const tenTrinnHtml = await readFile(path.join(out, '10-trinn', 'index.html'), 'utf8');
    assert.match(tenTrinnHtml, new RegExp(`<link rel="canonical" href="${EKSAMEN_CANONICAL_ORIGIN}/10-trinn">`, 'u'));
    const tenTitleMatch = tenTrinnHtml.match(/<title>([^<]+)<\/title>/u);
    const tenDescMatch = tenTrinnHtml.match(/<meta name="description" content="([^"]+)"/u);
    assert.ok(tenTitleMatch && tenTitleMatch[1].length <= 65, `expected <= 65 char title on /10-trinn, got ${tenTitleMatch?.[1]?.length}`);
    assert.ok(tenDescMatch && tenDescMatch[1].length >= 110 && tenDescMatch[1].length <= 165, `expected 110..165 char description on /10-trinn, got ${tenDescMatch?.[1]?.length}`);
    assert.equal((tenTrinnHtml.match(/class="seo-set-card"/g) || []).length, 6, 'expected 6 .seo-set-card elements in /10-trinn');
    assert.ok(tenTrinnHtml.includes('/?spor=10-trinn'));
    assert.ok(tenTrinnHtml.includes('1. mars 2027'));
    assert.equal(tenTrinnHtml.includes('100 % gratis'), false, '/10-trinn must not claim 100 % gratis');
    const tenLower = tenTrinnHtml.toLowerCase();
    for (const forbiddenTerm of ['indefinido', 'imperfektum', 'imperfecto', 'gerundium', 'subjuntivo']) {
      assert.equal(tenLower.includes(forbiddenTerm), false, `/10-trinn must not mention ${forbiddenTerm}`);
    }
    const tenLdMatch = tenTrinnHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/u);
    assert.ok(tenLdMatch, 'expected JSON-LD in /10-trinn');
    const tenLd = JSON.parse(tenLdMatch[1]);
    assert.ok(tenLd['@graph'].some((n) => n['@type'] === 'BreadcrumbList'));
    assert.ok(tenLd['@graph'].some((n) => n['@type'] === 'LearningResource' && n.isAccessibleForFree === undefined));
    assert.ok(tenLd['@graph'].some((n) => n['@type'] === 'FAQPage'));

    // Verify dedicated B2B school license page (/skole) stays clean and separate from B2C top-nav
    const skoleHtml = await readFile(path.join(out, 'skole', 'index.html'), 'utf8');
    assert.match(skoleHtml, new RegExp(`<link rel="canonical" href="${EKSAMEN_CANONICAL_ORIGIN}/skole">`, 'u'));
    assert.ok(skoleHtml.includes('4 995 kr/år (uten mva.)'));
    assert.ok(skoleHtml.includes('Ingen automatisk fornyelse'));
    assert.ok(skoleHtml.includes('Bestill med EHF-faktura (skolekode samme dag)'));
    assert.ok(skoleHtml.includes('Tilbud etter antall studiesteder'));
    assert.equal(skoleHtml.includes('19 900'), false, '/skole should quote multi-campus deals on request rather than hardcoding 19 900');
    const skoleLdMatch = skoleHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/u);
    assert.ok(skoleLdMatch, 'expected JSON-LD in /skole');
    const skoleLd = JSON.parse(skoleLdMatch[1]);
    assert.equal(skoleLd['@graph'].find((n) => n['@type'] === 'WebPage')?.mainEntity?.price, '4995');
    const topNavMatch = indexHtml.match(/<nav class="top-nav"[\s\S]*?<\/nav>/u);
    assert.ok(topNavMatch && !topNavMatch[0].includes('/skole'), 'top-nav must keep /skole out of B2C navigation');
    assert.ok(topNavMatch && topNavMatch[0].includes('/10-trinn'), 'top-nav should link to /10-trinn');
    assert.ok(indexHtml.includes('href="/skole">Skolelisens (EHF)</a>'), 'index.html should link calmly to /skole');

    const aboutHtml = await readFile(path.join(out, 'about', 'index.html'), 'utf8');
    assert.ok(aboutHtml.includes('FSP6219):</strong> 6 oppgavesett'), 'expected 6 oppgavesett for FSP6219 on /about');
    assert.ok(aboutHtml.includes('FSP6222):</strong> 6 oppgavesett'), 'expected 6 oppgavesett for FSP6222 on /about');
    const llmsTxt = await readFile(path.join(out, 'llms.txt'), 'utf8');
    assert.ok(llmsTxt.includes('VGS Spanish I (?spor=vgs-1):** 6 exam sets'), 'expected 6 exam sets for VGS Spanish I in llms.txt');
    assert.ok(llmsTxt.includes('VGS Spanish II (?spor=vgs-2):** 6 exam sets'), 'expected 6 exam sets for VGS Spanish II in llms.txt');

    // Verify title & meta description length hygiene on homepage, /verbboyer, /skole, and trust pages, plus noindex on 404.html
    for (const rel of ['index.html', 'verbboyer/index.html', 'skole/index.html', 'about/index.html', 'contact/index.html', 'privacy/index.html']) {
      const html = await readFile(path.join(out, rel), 'utf8');
      const titleMatch = html.match(/<title>([^<]+)<\/title>/u);
      const descMatch = html.match(/<meta name="description" content="([^"]+)"/u);
      assert.ok(titleMatch && titleMatch[1].length <= 65, `expected <= 65 char title on ${rel}, got ${titleMatch?.[1]?.length}`);
      assert.ok(descMatch && descMatch[1].length >= 100 && descMatch[1].length <= 165, `expected 100..165 char description on ${rel}, got ${descMatch?.[1]?.length}`);
      assert.match(html, new RegExp(`<meta property="og:image" content="${EKSAMEN_CANONICAL_ORIGIN}/og-image\\.png">`, 'u'));
      assert.ok(html.includes(`<script defer src="/assets/${analyticsJsAsset}" referrerpolicy="no-referrer"></script>`), `expected hashed analytics loader on ${rel}`);
    }
    const notFoundHtml = await readFile(path.join(out, '404.html'), 'utf8');
    assert.match(notFoundHtml, /<meta name="robots" content="noindex,follow">/u);
    assert.equal(notFoundHtml.includes('<link rel="canonical"'), false, '404.html must not emit a self-canonical tag');
    assert.equal(notFoundHtml.includes(analyticsJsAsset), false, '404.html must not load analytics');

    // FSP6222 stays strictly on A2 (never lists subjuntivo / pluscuamperfecto drills)
    const fsp6222Html = (await readFile(path.join(out, 'fsp6222', 'index.html'), 'utf8')).toLowerCase();
    assert.equal(fsp6222Html.includes('subjuntivo'), false, '/fsp6222 must not mention subjuntivo');
    assert.equal(fsp6222Html.includes('pluscuamperfecto'), false, '/fsp6222 must not mention pluscuamperfecto');
    assert.equal(fsp6222Html.includes('pluskvamperfektum'), false, '/fsp6222 must not mention pluskvamperfektum');

    // Verify open Spanish verb conjugator (/verbboyer) and its generated 78-verb x 13-tense dataset
    const verbHtml = await readFile(path.join(out, 'verbboyer', 'index.html'), 'utf8');
    assert.match(verbHtml, new RegExp(`<link rel="canonical" href="${EKSAMEN_CANONICAL_ORIGIN}/verbboyer">`, 'u'));
    assert.ok(verbHtml.includes('"isAccessibleForFree": true'), '/verbboyer must remain isAccessibleForFree: true');
    assert.ok(verbHtml.includes('class="table-wrapper"'), 'expected responsive table-wrapper in /verbboyer');
    assert.ok(verbHtml.includes(`<script src="/assets/${verbboyerDataJsAsset}" defer></script>`));
    assert.ok(verbHtml.includes(`<script src="/assets/${verbboyerJsAsset}" defer></script>`));
    const verbDataSource = await readFile(path.join(out, 'assets', verbboyerDataJsAsset), 'utf8');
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
      `${EKSAMEN_CANONICAL_ORIGIN}/10-trinn`,
      `${EKSAMEN_CANONICAL_ORIGIN}/fsp6219`,
      `${EKSAMEN_CANONICAL_ORIGIN}/fsp6222`,
      `${EKSAMEN_CANONICAL_ORIGIN}/psp5830`,
      `${EKSAMEN_CANONICAL_ORIGIN}/verbboyer`,
      `${EKSAMEN_CANONICAL_ORIGIN}/skole`,
      `${EKSAMEN_CANONICAL_ORIGIN}/about`,
      `${EKSAMEN_CANONICAL_ORIGIN}/contact`,
      `${EKSAMEN_CANONICAL_ORIGIN}/privacy`,
      `${EKSAMEN_CANONICAL_ORIGIN}/llms.txt`,
    ]) {
      assert.ok(sitemap.includes(`<loc>${expectedUrl}</loc>`), `expected ${expectedUrl} in spanskeksamen.no sitemap.xml`);
    }

    // Verify split exam-boot + per-track JSON chunks stay lean and every audioSrc resolves to an existing file in dist/
    const examBootSource = await readFile(path.join(out, 'assets', examBootJsAsset), 'utf8');
    assert.ok(Buffer.byteLength(examBootSource, 'utf8') < 50 * 1024, `expected compact exam-boot (< 50 KB), got ${Buffer.byteLength(examBootSource, 'utf8')} B`);
    const sandbox = {};
    sandbox.window = sandbox;
    sandbox.globalThis = sandbox;
    vm.runInNewContext(examBootSource, sandbox);
    const bootData = sandbox.EXAM_WORKSHOP_DATA;
    const chunks = sandbox.EXAM_WORKSHOP_CHUNKS;
    assert.ok(bootData?.tracks?.['10-trinn'], 'expected 10-trinn in EXAM_WORKSHOP_DATA boot payload');
    assert.equal(bootData.tracks['vgs-1'], undefined, 'vgs-1 must be split out of initial boot payload');
    assert.equal(bootData.tracks['vgs-2'], undefined, 'vgs-2 must be split out of initial boot payload');
    assert.equal(bootData.tracks['vgs-3'], undefined, 'vgs-3 must be split out of initial boot payload');
    assert.equal(chunks['vgs-1'], `/assets/${vgs1ChunkAsset}`);
    assert.equal(chunks['vgs-2'], `/assets/${vgs2ChunkAsset}`);
    assert.equal(chunks['vgs-3'], `/assets/${vgs3ChunkAsset}`);
    assert.equal(chunks.tider, `/assets/${tiderChunkAsset}`);

    const [vgs1Data, vgs2Data, vgs3Data, tiderData] = await Promise.all([
      readFile(path.join(out, 'assets', vgs1ChunkAsset), 'utf8').then(JSON.parse),
      readFile(path.join(out, 'assets', vgs2ChunkAsset), 'utf8').then(JSON.parse),
      readFile(path.join(out, 'assets', vgs3ChunkAsset), 'utf8').then(JSON.parse),
      readFile(path.join(out, 'assets', tiderChunkAsset), 'utf8').then(JSON.parse),
    ]);
    assert.equal(vgs1Data.sets.length, 6);
    assert.equal(vgs2Data.sets.length, 6);
    assert.equal(vgs3Data.sets.length, 5);
    assert.ok(tiderData.categories.length >= 3);

    const audioPaths = [];
    const walk = (node) => {
      if (!node || typeof node !== 'object') return;
      if (typeof node.audioSrc === 'string') audioPaths.push(node.audioSrc);
      for (const value of Object.values(node)) walk(value);
    };
    walk(bootData);
    walk(vgs1Data);
    walk(vgs2Data);
    walk(vgs3Data);
    walk(tiderData);
    assert.ok(audioPaths.length >= 30, `expected >= 30 exam audio paths, got ${audioPaths.length}`);
    for (const relSrc of audioPaths) {
      const resolvedUrl = new URL(relSrc, `${EKSAMEN_CANONICAL_ORIGIN}/`);
      const fileOnDisk = path.join(out, resolvedUrl.pathname.replace(/^\/+/u, ''));
      await access(fileOnDisk, constants.R_OK);
    }

    // Verify eksamen-site/vercel.json is valid and sets strict CSP + cleanUrls + immutable asset caching
    const vercelConfig = JSON.parse(await readFile(path.resolve('eksamen-site/vercel.json'), 'utf8'));
    assert.equal(vercelConfig.cleanUrls, true);
    assert.equal(vercelConfig.outputDirectory, 'dist');
    assert.equal(vercelConfig.installCommand, '');
    const htmlHeaderBlock = vercelConfig.headers.find((h) => h.source.includes('index.html'));
    const csp = htmlHeaderBlock?.headers?.find((h) => h.key === 'Content-Security-Policy')?.value || '';
    assert.match(csp, /script-src 'self'/u);
    assert.match(csp, /media-src 'self' blob:/u);
    assert.match(csp, /connect-src 'self'/u);
    for (const htmlRoute of ['/', '/index.html', '/10-trinn', '/skole', '/about', '/contact', '/privacy', '/fsp6219', '/fsp6222', '/psp5830', '/verbboyer']) {
      const routeHeader = vercelConfig.headers.find((h) => h.source === htmlRoute);
      assert.ok(routeHeader, `expected CSP header block for ${htmlRoute} in eksamen-site/vercel.json`);
      const routeCsp = routeHeader.headers.find((h) => h.key === 'Content-Security-Policy')?.value || '';
      assert.match(routeCsp, /connect-src 'self'/u, `expected connect-src 'self' on ${htmlRoute}`);
    }
    const immutableAssetsHeader = vercelConfig.headers.find((h) => h.source === '/assets/:path*');
    assert.ok(immutableAssetsHeader, 'expected immutable Cache-Control header block for /assets/:path*');
    assert.match(
      immutableAssetsHeader.headers.find((h) => h.key === 'Cache-Control')?.value || '',
      /max-age=31536000,\s*immutable/u,
    );
  } finally {
    await rm(tempDir, { recursive: true, force: true });
  }
});
