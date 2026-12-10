import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { copyFile, mkdtemp, mkdir, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import os from 'node:os';
import path from 'node:path';

test('Vercel config uses root Express discovery and sets the static output and function region', async () => {
  const config = JSON.parse(await readFile(new URL('../../vercel.json', import.meta.url), 'utf8'));
  assert.equal(config.framework, 'express');
  assert.deepEqual(config.regions, ['arn1']);
  assert.equal(config.functions, undefined, 'root Express discovery must not be overridden by legacy api/ function matching');
  assert.match(await readFile(new URL('../../index.js', import.meta.url), 'utf8'), /from\s*['"]express['"]/u);

  const cacheHeadersBySource = new Map(
    (config.headers || []).map((entry) => [
      entry.source,
      entry.headers?.find((header) => header.key === 'Cache-Control')?.value,
    ]),
  );
  for (const source of [
    '/undervisning',
    '/undervisning/',
    '/undervisning/index.html',
    '/undervisning/pakke.js',
    '/undervisning/time.css',
    '/undervisning/writing.js',
    '/undervisning/teacher.js',
    '/undervisning/analytics.js',
  ]) {
    assert.equal(
      cacheHeadersBySource.get(source),
      'public, max-age=0, must-revalidate',
      `expected must-revalidate Cache-Control header for ${source}`,
    );
  }
});

test('.vercelignore excludes stray PDFs while keeping undervisning partnerkort and arbeidsark PDFs', async () => {
  const lines = (await readFile(new URL('../../.vercelignore', import.meta.url), 'utf8'))
    .split(/\r?\n/u)
    .map((line) => line.trim());
  const pdfRuleIndex = lines.indexOf('*.pdf');
  const partnerkortIndex = lines.indexOf('!undervisning/*/partnerkort.pdf');
  const partnerkortAIndex = lines.indexOf('!undervisning/*/partnerkort-a.pdf');
  const partnerkortBIndex = lines.indexOf('!undervisning/*/partnerkort-b.pdf');
  const arbeidsarkIndex = lines.indexOf('!undervisning/*/arbeidsark.pdf');

  assert.notEqual(pdfRuleIndex, -1, 'expected .vercelignore to exclude *.pdf');
  assert.ok(partnerkortIndex > pdfRuleIndex, 'expected !undervisning/*/partnerkort.pdf after *.pdf');
  assert.ok(partnerkortAIndex > pdfRuleIndex, 'expected !undervisning/*/partnerkort-a.pdf after *.pdf');
  assert.ok(partnerkortBIndex > pdfRuleIndex, 'expected !undervisning/*/partnerkort-b.pdf after *.pdf');
  assert.ok(arbeidsarkIndex > pdfRuleIndex, 'expected !undervisning/*/arbeidsark.pdf after *.pdf');
});

async function withServer(app, run) {
  const server = createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  try {
    const address = server.address();
    await run(`http://127.0.0.1:${address.port}`);
  } finally {
    const closing = new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    server.closeAllConnections?.();
    await closing;
  }
}

test('Vercel public build stages only the explicit public assets and keeps private files out of the CDN directory', async () => {
  const { buildVercelPublic } = await import('../../scripts/build-vercel-public.mjs');
  const root = await mkdtemp(path.join(os.tmpdir(), 'spansk-vercel-build-'));
  const output = path.join(root, 'public-output');
  const put = async (relative, text = relative) => {
    const target = path.join(root, relative);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, text);
  };
  try {
    await Promise.all([
      put('index.html', '<h1>Local app</h1>'), put('manifest.webmanifest', '{}'), put('sw.js', 'self.test = true;'),
      put('eksamen/index.html', 'Eksamensverkstedet'), put('laerer/index.html', 'For lærere'),
      put('undervisning/index.html', 'Katalog'), put('dist/tailwind.css', 'body {}'), put('audio/listening/test.wav', 'audio'),
      put('audio/.DS_Store', 'desktop metadata'),
      put('README.md', 'internal'),
      put('Certificate of incorporation .pdf', 'private business document'), put('.env', 'secret'),
      put('googleda8e06f12dba466d.html', 'verification'),
      put('images/og-image.png', 'png-bytes'),
    ]);

    await buildVercelPublic({ rootDir: root, outputDir: output });
    const files = async (dir, prefix = '') => {
      const nested = await Promise.all((await readdir(dir, { withFileTypes: true })).map((entry) =>
        entry.isDirectory() ? files(path.join(dir, entry.name), `${prefix}${entry.name}/`) : [`${prefix}${entry.name}`]));
      return nested.flat();
    };
    const staged = (await files(output)).sort();
    assert.deepEqual(staged, [
      'audio/listening/test.wav', 'dist/tailwind.css',
      'eksamen/index.html', 'googleda8e06f12dba466d.html', 'index.html', 'laerer/index.html', 'manifest.webmanifest', 'og-image.png', 'sw.js', 'undervisning/index.html',
    ]);
    assert.equal(await readFile(path.join(output, 'index.html'), 'utf8'), '<h1>Local app</h1>');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('build-culture-preview skips docs/kultur previews on Vercel when docs/ is excluded, while --check still enforces docs/', async () => {
  const repoRoot = fileURLToPath(new URL('../../', import.meta.url));
  const scriptPath = path.join(repoRoot, 'scripts/build-culture-preview.mjs');
  const tempDir = await mkdtemp(path.join(os.tmpdir(), 'spansk-vercel-culture-'));
  try {
    await Promise.all([
      symlink(path.join(repoRoot, 'data'), path.join(tempDir, 'data')),
      symlink(path.join(repoRoot, 'images'), path.join(tempDir, 'images')),
      copyFile(path.join(repoRoot, 'index.html'), path.join(tempDir, 'index.html')),
    ]);

    const vercelBuild = spawnSync(process.execPath, [scriptPath], {
      cwd: tempDir,
      env: { ...process.env, VERCEL: '1' },
      encoding: 'utf8',
    });
    assert.equal(vercelBuild.status, 0, vercelBuild.stderr);
    assert.match(vercelBuild.stdout, /docs\/kultur previews skipped/u);
    const entries = await readdir(tempDir);
    assert.equal(entries.includes('docs'), false, 'docs/ must not be created when skipped on Vercel');

    const checkRun = spawnSync(process.execPath, [scriptPath, '--check'], {
      cwd: tempDir,
      env: { ...process.env, VERCEL: '1' },
      encoding: 'utf8',
    });
    assert.notEqual(checkRun.status, 0, '--check must fail when docs/kultur/ is missing');
  } finally {
    await rm(tempDir, { recursive: true, force: true });
  }
});

test('Vercel public Express app serves allowlisted assets, redirects legacy paths cleanly, and keeps private files isolated', async () => {
  const { createPublicApp } = await import('../../server/vercel-app.js');
  const app = createPublicApp();

  await withServer(app, async (origin) => {
    const home = await fetch(origin, { redirect: 'manual' });
    assert.equal(home.status, 200);
    assert.equal(home.headers.get('cache-control'), 'public, max-age=0, must-revalidate');
    assert.equal(home.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(home.headers.get('referrer-policy'), 'same-origin');
    assert.match(home.headers.get('content-security-policy') || '', /default-src 'none'/u);
    assert.match(home.headers.get('content-type') || '', /^text\/html/u);
    assert.match(await home.text(), /Spansk på 1-2-3/u);

    const publicAssets = [
      ['/index.html', 'public, max-age=0, must-revalidate'],
      ['/dist/tailwind.css', 'public, max-age=0, must-revalidate'],
      ['/sw.js', 'public, max-age=0, must-revalidate'],
      ['/manifest.webmanifest', 'public, max-age=0, must-revalidate'],
      ['/besoksstatistikk.html', 'public, max-age=0, must-revalidate'],
      ['/favicon.ico', 'public, max-age=86400'],
      ['/audio/uttale/refold-v1/ESPhoneticWritingSystem_1_word.mp3', 'public, max-age=86400, immutable'],
    ];

    for (const [assetPath, expectedCacheControl] of publicAssets) {
      const response = await fetch(`${origin}${assetPath}`, { redirect: 'manual' });
      assert.equal(response.status, 200, `expected 200 for ${assetPath}`);
      assert.equal(response.headers.get('cache-control'), expectedCacheControl, `expected Cache-Control for ${assetPath}`);
      await response.arrayBuffer();
    }

    const teacherRes = await fetch(`${origin}/laerer/`);
    assert.equal(teacherRes.status, 200, 'expected 200 on /laerer/');
    assert.equal(teacherRes.headers.get('cache-control'), 'public, max-age=0, must-revalidate');
    assert.match(teacherRes.headers.get('content-security-policy') || '', /script-src 'self'/u);
    const teacherHtml = await teacherRes.text();
    assert.match(teacherHtml, /<link rel="canonical" href="https:\/\/www\.spansk123\.no\/laerer\/">/u);
    assert.match(teacherHtml, /<meta property="og:image" content="https:\/\/www\.spansk123\.no\/og-image\.png">/u);
    const teacherDesc = teacherHtml.match(/<meta name="description" content="([^"]+)"/u);
    assert.ok(teacherDesc && teacherDesc[1].length <= 165, `expected <= 165 char meta description on /laerer/, got ${teacherDesc?.[1]?.length}`);
    const teacherLd = teacherHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/u);
    assert.ok(teacherLd, 'expected JSON-LD on /laerer/');
    assert.ok(JSON.parse(teacherLd[1])['@graph'].some((n) => n['@type'] === 'BreadcrumbList'));

    const undervisningIndex = await fetch(`${origin}/undervisning/`);
    assert.equal(undervisningIndex.status, 200, 'expected 200 on /undervisning/');
    const undervisningHtml = await undervisningIndex.text();
    assert.match(undervisningHtml, /<link rel="canonical" href="https:\/\/www\.spansk123\.no\/undervisning\/">/u);
    assert.match(undervisningHtml, /<meta property="og:image" content="https:\/\/www\.spansk123\.no\/og-image\.png">/u);
    const undervisningDesc = undervisningHtml.match(/<meta name="description" content="([^"]+)"/u);
    assert.ok(undervisningDesc && undervisningDesc[1].length <= 165, `expected <= 165 char meta description on /undervisning/, got ${undervisningDesc?.[1]?.length}`);
    const undervisningLd = undervisningHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/u);
    assert.ok(undervisningLd, 'expected JSON-LD on /undervisning/');
    assert.ok(JSON.parse(undervisningLd[1])['@graph'].some((n) => n['@type'] === 'CollectionPage'));

    const freeLesson = await fetch(`${origin}/undervisning/tall/`);
    assert.equal(freeLesson.status, 200, 'expected 200 on free lesson /undervisning/tall/');
    const freeLessonHtml = await freeLesson.text();
    assert.match(freeLessonHtml, /<link rel="canonical" href="https:\/\/www\.spansk123\.no\/undervisning\/tall\/index\.html">/u);
    assert.match(freeLessonHtml, /<meta property="og:image" content="https:\/\/www\.spansk123\.no\/og-image\.png">/u);
    assert.equal(freeLessonHtml.includes('noindex'), false, 'free sample lesson must remain indexable');
    const freeStudentPage = await fetch(`${origin}/undervisning/tall/elev.html`);
    assert.equal(freeStudentPage.status, 200);
    assert.match(await freeStudentPage.text(), /<meta name="robots" content="noindex,follow">/u);
    const freeWorksheetPage = await fetch(`${origin}/undervisning/tall/arbeidsark.html`);
    assert.equal(freeWorksheetPage.status, 200);
    assert.match(await freeWorksheetPage.text(), /<meta name="robots" content="noindex,follow">/u);

    const paidLesson = await fetch(`${origin}/undervisning/familie/`, { redirect: 'manual' });
    assert.equal(paidLesson.status, 302, 'expected paywall 302 on locked lesson /undervisning/familie/');
    assert.equal(paidLesson.headers.get('location'), '/undervisning/?las=familie');

    const undervisningSource = await readFile(new URL('../../server/undervisning-access.js', import.meta.url), 'utf8');
    assert.match(
      undervisningSource,
      /DEFAULT_UNDERVISNING_DIR\s*=\s*path\.join\(fileURLToPath\(new URL\('\.\.\/',\s*import\.meta\.url\)\),\s*'undervisning'\)/u,
      'undervisning-access.js must statically reference ../undervisning from import.meta.url for @vercel/nft tracing',
    );

    const missingAudio = await fetch(`${origin}/audio/does-not-exist.mp3`);
    assert.equal(missingAudio.status, 404);
    await missingAudio.arrayBuffer();

    const cultureRedirect = await fetch(`${origin}/docs/kultur/jul-spania-chile/index.html`, { redirect: 'manual' });
    assert.equal(cultureRedirect.status, 302);
    assert.equal(cultureRedirect.headers.get('location'), '/undervisning/jul-spania-chile/elev.html');

    // Legacy /eksamen/ paths permanently redirect to the dedicated https://www.spanskeksamen.no/ domain
    for (const [legacyExamPath, expectedTarget] of [
      ['/eksamen', 'https://www.spanskeksamen.no/'],
      ['/eksamen/', 'https://www.spanskeksamen.no/'],
      ['/eksamen/index.html', 'https://www.spanskeksamen.no/'],
      ['/eksamen/?spor=vgs-2', 'https://www.spanskeksamen.no/?spor=vgs-2'],
      ['/eksamen/?spor=10-trinn', 'https://www.spanskeksamen.no/?spor=10-trinn'],
      ['/eksamen/?spor=%3Cscript%3Ealert(1)%3C%2Fscript%3E', 'https://www.spanskeksamen.no/'],
      ['/fsp6219', 'https://www.spanskeksamen.no/fsp6219'],
      ['/fsp6222/', 'https://www.spanskeksamen.no/fsp6222'],
      ['/psp5830', 'https://www.spanskeksamen.no/psp5830'],
      ['/verbboyer', 'https://www.spanskeksamen.no/verbboyer'],
    ]) {
      const examRedirect = await fetch(`${origin}${legacyExamPath}`, { redirect: 'manual' });
      assert.equal(examRedirect.status, 301, `expected 301 for ${legacyExamPath}`);
      assert.equal(examRedirect.headers.get('location'), expectedTarget);
    }

    // Retired Feide /school paths and short paths permanently redirect to /laerer/ and trust anchors
    for (const [shortPath, target] of [
      ['/school', '/laerer/'],
      ['/school/', '/laerer/'],
      ['/school.html', '/laerer/'],
      ['/skole', '/laerer/'],
      ['/skole/', '/laerer/'],
      ['/for-laerere', '/laerer/'],
      ['/besoksstatistikk', '/besoksstatistikk.html'],
      ['/personvern', '/privacy'],
      ['/personvern.html', '/privacy'],
    ]) {
      const redirectRes = await fetch(`${origin}${shortPath}`, { redirect: 'manual' });
      assert.equal(redirectRes.status, 301, `expected 301 for ${shortPath}`);
      assert.equal(redirectRes.headers.get('location'), target);
    }

    for (const privatePath of ['/server/vercel-app.js', '/package.json', '/.env']) {
      const response = await fetch(`${origin}${privatePath}`, { headers: { Accept: 'application/json' } });
      assert.equal(response.status, 404, `expected private path ${privatePath} to return 404`);
      assert.deepEqual(await response.json(), { error: 'Fant ikke siden.' });
    }
  });
});

test('service worker never fulfills navigate requests with a cached redirected response', async () => {
  const swSource = await readFile(new URL('../../sw.js', import.meta.url), 'utf8');
  assert.match(
    swSource,
    /if\s*\(\s*cached\s*&&\s*!\(\s*request\.mode\s*===\s*['"]navigate['"]\s*&&\s*cached\.redirected\s*\)\s*\)\s*return\s+cached;/u,
    'expected sw.js to guard against returning cached redirected responses on navigate requests',
  );
});

test('Vercel public Express app supports Markdown content negotiation, agent-friendly 404s, discovery files, and trust anchors', async () => {
  const { createPublicApp } = await import('../../server/vercel-app.js');
  const { prefersMarkdown } = await import('../../server/agent-readiness.js');
  const { FREE_SAMPLE_LESSON_IDS } = await import('../../src/domain/school-license.js');

  assert.equal(prefersMarkdown({ headers: { accept: 'text/markdown' } }), true);
  assert.equal(prefersMarkdown({ headers: { accept: 'text/markdown, text/html;q=0.9' } }), true);
  assert.equal(prefersMarkdown({ headers: { accept: 'text/html, text/markdown;q=0.5' } }), false);
  assert.equal(prefersMarkdown({ headers: { accept: 'text/markdown;q=0' } }), false);
  assert.equal(prefersMarkdown({ headers: { accept: '*/*' } }), false);
  assert.equal(prefersMarkdown({ headers: {} }), false);

  const app = createPublicApp();

  await withServer(app, async (origin) => {
    // 1. Homepage Markdown negotiation & Vary: Accept
    for (const target of ['/', '/index.html']) {
      const mdRes = await fetch(`${origin}${target}`, { headers: { Accept: 'text/markdown' } });
      assert.equal(mdRes.status, 200);
      assert.match(mdRes.headers.get('content-type') || '', /^text\/markdown/u);
      assert.match(mdRes.headers.get('vary') || '', /\bAccept\b/i);
      const mdBody = await mdRes.text();
      assert.match(mdBody, /^# Spansk på 1-2-3/u);
      assert.match(mdBody, /\/llms\.txt/u);
      assert.equal(mdBody.includes('\u00b7'), false);
      assert.equal(mdBody.includes('Undervisningspakken'), false, 'HOME_MARKDOWN must not contain Undervisningspakken');
      assert.equal(mdBody.includes('3 490'), false, 'HOME_MARKDOWN must not contain 3 490');
      assert.equal(mdBody.includes('på tvers av enheter og skoleår'), false, 'HOME_MARKDOWN must not claim cross-device SM-2 sync');

      const htmlRes = await fetch(`${origin}${target}`, { headers: { Accept: 'text/html' } });
      assert.equal(htmlRes.status, 200);
      assert.match(htmlRes.headers.get('content-type') || '', /^text\/html/u);
      assert.match(htmlRes.headers.get('vary') || '', /\bAccept\b/i);
      const htmlBody = await htmlRes.text();
      assert.match(htmlBody, /<link rel="canonical" href="https:\/\/www\.spansk123\.no\/">/u);
      const homeDesc = htmlBody.match(/<meta name="description" content="([^"]+)"/u);
      assert.ok(homeDesc && homeDesc[1].length <= 165, `expected <= 165 char meta description on /, got ${homeDesc?.[1]?.length}`);
      assert.match(htmlBody, /<meta property="og:image" content="https:\/\/www\.spansk123\.no\/og-image\.png">/u);
      assert.match(htmlBody, /<meta property="og:type" content="website">/u);
      const ldMatch = htmlBody.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/u);
      assert.ok(ldMatch, 'expected JSON-LD script block on homepage');
      const ldJson = JSON.parse(ldMatch[1]);
      const org = ldJson['@graph'].find((node) => node['@type'] === 'Organization');
      const softApp = ldJson['@graph'].find((node) => node['@type'] === 'SoftwareApplication');
      assert.ok(org?.contactPoint?.length > 0 && org.contactPoint[0].email === 'ole@spansk123.no');
      assert.equal(org?.address?.['@type'], 'PostalAddress');
      assert.equal(org?.address?.postalCode, '5151');
      assert.equal(softApp?.name, 'Spansk på 1-2-3');
      assert.deepEqual(softApp?.offers?.map((offer) => offer.price), ['0', '4995']);
      assert.equal(JSON.stringify(softApp?.offers || []).includes('Undervisningspakken'), false);
    }

    // 2. Discovery & media endpoints
    const llmsRes = await fetch(`${origin}/llms.txt`);
    assert.equal(llmsRes.status, 200);
    const llmsBody = await llmsRes.text();
    assert.match(llmsBody, /## When to use Spansk på 1-2-3/u);
    assert.match(llmsBody, /https:\/\/www\.spansk123\.no/u);
    assert.match(llmsBody, /ole@spansk123\.no/u);
    assert.equal(llmsBody.includes('\u00b7'), false);
    assert.equal(llmsBody.includes('Undervisningspakken'), false, '/llms.txt must not contain Undervisningspakken');
    assert.equal(llmsBody.includes('3,490'), false, '/llms.txt must not contain 3,490');
    assert.equal(llmsBody.includes('cross-device/cross-grade SM-2'), false, '/llms.txt must not claim cross-device SM-2 sync');

    const sitemapRes = await fetch(`${origin}/sitemap.xml`);
    assert.equal(sitemapRes.status, 200);
    assert.match(sitemapRes.headers.get('content-type') || '', /application\/xml/u);
    const sitemapBody = await sitemapRes.text();
    assert.match(sitemapBody, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/u);
    assert.match(sitemapBody, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/u);
    for (const expectedUrl of [
      'https://www.spansk123.no/',
      'https://www.spansk123.no/laerer/',
      'https://www.spansk123.no/undervisning/',
      'https://www.spansk123.no/about',
      'https://www.spansk123.no/contact',
      'https://www.spansk123.no/privacy',
      ...FREE_SAMPLE_LESSON_IDS.map((id) => `https://www.spansk123.no/undervisning/${id}/index.html`),
    ]) {
      assert.ok(sitemapBody.includes(`<loc>${expectedUrl}</loc>`), `expected ${expectedUrl} in sitemap.xml`);
    }
    assert.equal(sitemapBody.includes('<loc>https://www.spansk123.no/school</loc>'), false, 'sitemap.xml must not advertise retired /school route');
    assert.equal(sitemapBody.includes('<loc>https://www.spansk123.no/eksamen/</loc>'), false, 'sitemap.xml must not list /eksamen/ after move to spanskeksamen.no');

    const robotsRes = await fetch(`${origin}/robots.txt`);
    assert.equal(robotsRes.status, 200);
    const robotsBody = await robotsRes.text();
    assert.match(robotsBody, /Sitemap: https:\/\/www\.spansk123\.no\/sitemap\.xml/u);
    assert.match(robotsBody, /Disallow: \/api\//u);

    const ogRes = await fetch(`${origin}/og-image.png`);
    assert.equal(ogRes.status, 200);
    assert.match(ogRes.headers.get('content-type') || '', /^image\/png/u);
    const ogBuf = Buffer.from(await ogRes.arrayBuffer());
    assert.deepEqual([...ogBuf.subarray(0, 4)], [0x89, 0x50, 0x4e, 0x47]);

    // 3. Trust anchor pages (/about, /contact, /privacy)
    for (const trustPath of ['/about', '/contact', '/privacy']) {
      const htmlRes = await fetch(`${origin}${trustPath}`, { headers: { Accept: 'text/html' } });
      assert.equal(htmlRes.status, 200, `expected 200 for ${trustPath}`);
      assert.match(htmlRes.headers.get('content-type') || '', /^text\/html/u);
      assert.match(htmlRes.headers.get('vary') || '', /\bAccept\b/i);
      const html = await htmlRes.text();
      assert.equal(html.includes('\u00b7'), false);
      assert.match(html, /<meta property="og:image" content="https:\/\/www\.spansk123\.no\/og-image\.png">/u);
      assert.match(html, new RegExp(`<link rel="canonical" href="https://www\\.spansk123\\.no${trustPath}">`, 'u'));
      const trustDesc = html.match(/<meta name="description" content="([^"]+)"/u);
      assert.ok(trustDesc && trustDesc[1].length <= 165, `expected <= 165 char meta description on ${trustPath}, got ${trustDesc?.[1]?.length}`);
      assert.equal(html.includes('Undervisningspakken'), false, `${trustPath} must not contain Undervisningspakken`);
      assert.equal(html.includes('3 490'), false, `${trustPath} must not contain 3 490`);
      assert.equal(html.includes('på tvers av enheter og skoleår'), false, `${trustPath} must not claim cross-device SM-2 sync`);
      const stripped = html.replace(/<[^>]+>/gu, ' ').replace(/\s+/gu, ' ').trim();
      assert.ok(stripped.length >= 500, `expected >= 500 chars on ${trustPath}, got ${stripped.length}`);

      const mdRes = await fetch(`${origin}${trustPath}`, { headers: { Accept: 'text/markdown' } });
      assert.equal(mdRes.status, 200);
      assert.match(mdRes.headers.get('content-type') || '', /^text\/markdown/u);
      const mdBody = await mdRes.text();
      assert.ok(mdBody.length >= 500);
      assert.equal(html.includes('Skolepakke med Feide'), false, `${trustPath} must not pitch retired Skolepakke med Feide`);
      if (trustPath === '/privacy') {
        assert.match(html, /Google Drive/u);
        assert.match(html, /OneDrive/u);
        assert.match(html, /elev\.html/u);
        assert.match(mdBody, /Google Drive/u);
        assert.match(mdBody, /OneDrive/u);
        assert.match(mdBody, /elev\.html/u);
        assert.equal(html.includes('auth.dataporten.no'), false);
        assert.equal(mdBody.includes('auth.dataporten.no'), false);
      }
    }

    // 4. Agent-friendly 404s across Markdown, HTML, and JSON
    const md404 = await fetch(`${origin}/__ora-404-probe-test`, { headers: { Accept: 'text/markdown' } });
    assert.equal(md404.status, 404);
    assert.match(md404.headers.get('content-type') || '', /^text\/markdown/u);
    assert.match(md404.headers.get('vary') || '', /\bAccept\b/i);
    const md404Body = await md404.text();
    assert.ok(md404Body.length >= 20);
    assert.match(md404Body, /\/llms\.txt/u);
    assert.match(md404Body, /\/sitemap\.xml/u);
    assert.equal(md404Body.includes('\u00b7'), false);

    const html404 = await fetch(`${origin}/__ora-404-probe-test`, { headers: { Accept: 'text/html' } });
    assert.equal(html404.status, 404);
    assert.match(html404.headers.get('content-type') || '', /^text\/html/u);
    assert.match(html404.headers.get('vary') || '', /\bAccept\b/i);
    assert.match(await html404.text(), /Fant ikke siden/u);

    const json404 = await fetch(`${origin}/__ora-404-probe-test`, { headers: { Accept: 'application/json' } });
    assert.equal(json404.status, 404);
    assert.match(json404.headers.get('content-type') || '', /^application\/json/u);
    assert.match(json404.headers.get('vary') || '', /\bAccept\b/i);
  });
});
