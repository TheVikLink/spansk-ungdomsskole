import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  FREE_SAMPLE_LESSON_IDS,
  createSchoolLicenseCode,
  createStudentLessonToken,
  isFreeLessonId,
  studentLessonCookieName,
  verifySchoolLicenseCode,
  verifyStudentLessonToken,
} from '../../src/domain/school-license.js';
import { startLocalDevServer } from '../../scripts/local-dev-server.mjs';
import { buildVercelPublic } from '../../scripts/build-vercel-public.mjs';

const projectRoot = fileURLToPath(new URL('../../', import.meta.url));
const TEST_SECRET = 'test-signing-secret-at-least-32-chars-long';

async function withServer(options, run) {
  const srv = await startLocalDevServer({
    rootDir: projectRoot,
    getSecret: () => TEST_SECRET,
    cookieSecure: false,
    enforcePaywall: true,
    ...options,
  });
  try {
    await run(srv.origin);
  } finally {
    await srv.close();
  }
}

test('createSchoolLicenseCode and verifySchoolLicenseCode validate signatures, plans, and expiry', () => {
  assert.deepEqual(FREE_SAMPLE_LESSON_IDS, ['wordkeys-recognizable', 'hilsener', 'tall', 'jul-spania-chile']);
  assert.equal(isFreeLessonId('tall'), true);
  assert.equal(isFreeLessonId('jul-spania-chile'), true);
  assert.equal(isFreeLessonId('familie'), false);

  const code = createSchoolLicenseCode({
    school: 'Fjell ungdomsskole',
    plan: 'undervisningspakke',
    expiresAt: '2027-08-31',
    licenseId: 'lic-demo-01',
  }, TEST_SECRET);

  const ok = verifySchoolLicenseCode(code, TEST_SECRET, new Date('2026-11-24T12:00:00Z'));
  assert.equal(ok.valid, true);
  assert.deepEqual(ok.license, {
    id: 'lic-demo-01',
    plan: 'undervisningspakke',
    school: 'Fjell ungdomsskole',
    expiresAt: '2027-08-31',
  });

  // Tampered payload
  const [prefix, , sigB64] = code.split('.');
  const tamperedPayload = Buffer.from(JSON.stringify({
    v: 1, id: 'lic-demo-01', plan: 'kommunepakke', school: 'Gratis skole', exp: '2099-12-31',
  }), 'utf8').toString('base64url');
  assert.equal(verifySchoolLicenseCode(`${prefix}.${tamperedPayload}.${sigB64}`, TEST_SECRET).valid, false);

  // Wrong secret
  assert.equal(verifySchoolLicenseCode(code, 'another-completely-different-secret-key').valid, false);

  // Expired
  assert.deepEqual(verifySchoolLicenseCode(code, TEST_SECRET, new Date('2027-09-01T00:00:00Z')), { valid: false, reason: 'expired' });

  // Malformed
  assert.deepEqual(verifySchoolLicenseCode('not-a-code', TEST_SECRET), { valid: false, reason: 'malformed' });
});

test('hardcoded promo code SPANSK2026 is rejected while signed 14-day trial codes unlock and expire cleanly', async () => {
  assert.deepEqual(verifySchoolLicenseCode('SPANSK2026', TEST_SECRET, new Date('2026-12-10T12:00:00Z')), {
    valid: false,
    reason: 'malformed',
  });
  assert.deepEqual(verifySchoolLicenseCode('spansk2026', TEST_SECRET, new Date('2026-12-10T12:00:00Z')), {
    valid: false,
    reason: 'malformed',
  });

  const trialCode = createSchoolLicenseCode({
    school: 'Fjordbyen ungdomsskole (14 dagers prøve)',
    expiresAt: '2026-12-24',
    licenseId: 'demo-fjordbyen',
  }, TEST_SECRET);
  const trialOk = verifySchoolLicenseCode(trialCode, TEST_SECRET, new Date('2026-12-24T23:59:59Z'));
  assert.equal(trialOk.valid, true);
  assert.equal(trialOk.license.id, 'demo-fjordbyen');
  assert.deepEqual(verifySchoolLicenseCode(trialCode, TEST_SECRET, new Date('2026-12-25T00:00:00Z')), {
    valid: false,
    reason: 'expired',
  });

  await withServer({}, async (origin) => {
    const rejectedRes = await fetch(`${origin}/api/license/activate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: 'SPANSK2026' }),
    });
    assert.equal(rejectedRes.status, 400);

    const activateRes = await fetch(`${origin}/api/license/activate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: trialCode }),
    });
    assert.equal(activateRes.status, 200);
    const cookie = activateRes.headers.get('set-cookie').split(';')[0];
    assert.equal((await fetch(`${origin}/undervisning/familie/index.html`, { headers: { Cookie: cookie } })).status, 200);
    assert.equal((await fetch(`${origin}/undervisning/familie/arbeidsark.html`, { headers: { Cookie: cookie } })).status, 200);
    assert.equal((await fetch(`${origin}/undervisning/familie/partnerkort.html`, { headers: { Cookie: cookie } })).status, 200);
  });
});

test('api/undervisning and api/license allow free sample lessons and lock paid lessons until activation', async () => {
  await withServer({}, async (origin) => {
    for (const freeId of FREE_SAMPLE_LESSON_IDS) {
      assert.equal((await fetch(`${origin}/undervisning/${freeId}/index.html`)).status, 200, `${freeId} HTML should be free`);
      assert.equal((await fetch(`${origin}/undervisning/${freeId}/partnerkort.html`)).status, 200, `${freeId} partnerkort HTML should be free`);
    }

    assert.equal((await fetch(`${origin}/undervisning/jul-spania-chile/elev.html`)).status, 200);
    assert.equal((await fetch(`${origin}/undervisning/jul-spania-chile/arbeidsark.html`)).status, 200);
    assert.equal((await fetch(`${origin}/undervisning/jul-spania-chile/partnerkort-a.html`)).status, 200);
    assert.equal((await fetch(`${origin}/undervisning/jul-spania-chile/partnerkort-b.html`)).status, 200);
    assert.equal((await fetch(`${origin}/undervisning/jul-spania-chile/jul-spania-chile.mp3`)).status, 200);

    const freeStudentLink = await fetch(`${origin}/api/license/student-link`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lessonId: 'jul-spania-chile' }),
    });
    assert.equal(freeStudentLink.status, 200);
    assert.deepEqual(await freeStudentLink.json(), {
      url: '/undervisning/jul-spania-chile/elev.html',
      free: true,
    });

    // Paid lesson HTML redirects to portal; MP3 returns 402
    const lockedHtml = await fetch(`${origin}/undervisning/familie/index.html`, { redirect: 'manual' });
    assert.equal(lockedHtml.status, 302);
    assert.equal(lockedHtml.headers.get('location'), '/undervisning/?las=familie');

    const lockedNoSlash = await fetch(`${origin}/undervisning/familie`, { redirect: 'manual' });
    assert.equal(lockedNoSlash.status, 302);
    assert.equal(lockedNoSlash.headers.get('location'), '/undervisning/?las=familie');

    assert.equal((await fetch(`${origin}/undervisning/familie/partnerkort.html`, { redirect: 'manual' })).status, 302);
    assert.equal((await fetch(`${origin}/undervisning/familie/familie.mp3`)).status, 402);

    // Path traversal or unknown files return 404
    assert.equal((await fetch(`${origin}/undervisning/..%2Fpackage.json`)).status, 404);
    assert.equal((await fetch(`${origin}/undervisning/familie/secret.env`)).status, 404);

    // Invalid and expired codes rejected
    const badActivate = await fetch(`${origin}/api/license/activate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: 'SP123.bad.sig' }),
    });
    assert.equal(badActivate.status, 400);

    const expiredCode = createSchoolLicenseCode({ school: 'Gammel skole', expiresAt: '2025-01-01' }, TEST_SECRET);
    const expActivate = await fetch(`${origin}/api/license/activate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: expiredCode }),
    });
    assert.equal(expActivate.status, 400);
    assert.match((await expActivate.json()).error, /utløpt/u);

    // Valid activation sets HttpOnly cookie and unlocks paid lessons
    const validCode = createSchoolLicenseCode({ school: 'Nordstrand ungdomsskole', expiresAt: '2027-08-31' }, TEST_SECRET);
    const okActivate = await fetch(`${origin}/api/license/activate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: validCode }),
    });
    assert.equal(okActivate.status, 200);
    const body = await okActivate.json();
    assert.equal(body.active, true);
    assert.equal(body.school, 'Nordstrand ungdomsskole');
    const setCookie = okActivate.headers.get('set-cookie');
    assert.ok(setCookie?.includes('HttpOnly'));
    const cookieHeader = setCookie.split(';')[0];

    const statusRes = await fetch(`${origin}/api/license/status`, { headers: { Cookie: cookieHeader } });
    assert.equal(statusRes.status, 200);
    assert.equal((await statusRes.json()).school, 'Nordstrand ungdomsskole');

    assert.equal((await fetch(`${origin}/undervisning/familie/index.html`, { headers: { Cookie: cookieHeader } })).status, 200);
    assert.equal((await fetch(`${origin}/undervisning/familie/arbeidsark.html`, { headers: { Cookie: cookieHeader } })).status, 200);
    assert.equal((await fetch(`${origin}/undervisning/familie/partnerkort.html`, { headers: { Cookie: cookieHeader } })).status, 200);
    assert.equal((await fetch(`${origin}/undervisning/familie/partnerkort-a.html`, { headers: { Cookie: cookieHeader } })).status, 200);
    assert.equal((await fetch(`${origin}/undervisning/familie/partnerkort-b.html`, { headers: { Cookie: cookieHeader } })).status, 200);

    const unlockedNoSlash = await fetch(`${origin}/undervisning/familie`, {
      redirect: 'manual',
      headers: { Cookie: cookieHeader },
    });
    assert.equal(unlockedNoSlash.status, 302);
    assert.equal(unlockedNoSlash.headers.get('location'), '/undervisning/familie/');

    const deactivate = await fetch(`${origin}/api/license/deactivate`, {
      method: 'POST',
      headers: { Cookie: cookieHeader },
    });
    assert.equal(deactivate.status, 200);
    assert.ok(deactivate.headers.get('set-cookie')?.includes('Max-Age=0'));
  });
});

test('buildVercelPublic stages only top-level portal assets and free sample lessons into public CDN', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'spansk-vercel-undervisning-'));
  const output = path.join(root, 'public');
  const put = async (relative, text = relative) => {
    const target = path.join(root, relative);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, text);
  };
  try {
    await Promise.all([
      put('index.html', '<h1>App</h1>'),
      put('laerer/index.html', 'laerer'),
      put('manifest.webmanifest', '{}'),
      put('sw.js', 'self.test = true;'),
      put('dist/tailwind.css', 'body{}'),
      put('audio/ord/test.mp3', 'audio'),
      put('audio/eksamen/should-skip.mp3', 'skip'),
      put('undervisning/index.html', 'portal'),
      put('undervisning/time.css', 'css'),
      put('undervisning/writing.js', 'js'),
      put('undervisning/pakke.js', 'pakke'),
      put('undervisning/teacher.js', 'teacher'),
      put('undervisning/analytics.js', 'analytics'),
      put('undervisning/tall/index.html', 'free'),
      put('undervisning/hilsener/partnerkort.html', 'free-card'),
      put('undervisning/jul-spania-chile/index.html', 'free'),
      put('undervisning/wordkeys-recognizable/index.html', 'free'),
      put('undervisning/familie/index.html', 'paid'),
      put('undervisning/familie/partnerkort.html', 'paid-card'),
    ]);

    await buildVercelPublic({ rootDir: root, outputDir: output });
    const listFiles = async (dir, prefix = '') => {
      const entries = await readdir(dir, { withFileTypes: true });
      const nested = await Promise.all(entries.map((entry) => (
        entry.isDirectory()
          ? listFiles(path.join(dir, entry.name), `${prefix}${entry.name}/`)
          : [`${prefix}${entry.name}`]
      )));
      return nested.flat();
    };
    const undervisningFiles = (await listFiles(path.join(output, 'undervisning'))).sort();
    assert.deepEqual(undervisningFiles, [
      'analytics.js',
      'hilsener/partnerkort.html',
      'index.html',
      'jul-spania-chile/index.html',
      'pakke.js',
      'tall/index.html',
      'teacher.js',
      'time.css',
      'wordkeys-recognizable/index.html',
      'writing.js',
    ]);
    const audioFiles = (await listFiles(path.join(output, 'audio'))).sort();
    assert.deepEqual(audioFiles, ['ord/test.mp3']);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('service worker bypasses /undervisning routes so paywall redirects stay network-only', async () => {
  const swText = await readFile(path.join(projectRoot, 'sw.js'), 'utf8');
  assert.match(swText, /pathname\s*===\s*'\/undervisning'/u);
  assert.match(swText, /pathname\.startsWith\('\/undervisning\/'\)/u);
  assert.match(swText, /pathname\.startsWith\('\/_vercel\/'\)/u);
});

test('createStudentLessonToken and /api/license/student-link scope student access without exposing teacher keys or partner cards', async () => {
  assert.equal(studentLessonCookieName(true), '__Secure-spansk123_elev');
  assert.equal(studentLessonCookieName(false), 'spansk123_elev_dev');

  const token = createStudentLessonToken({ lessonId: 'familie', expiresAt: '2027-08-31' }, TEST_SECRET);
  assert.deepEqual(
    verifyStudentLessonToken(token, 'familie', TEST_SECRET, new Date('2026-11-25T08:00:00Z')),
    { valid: true, lessonId: 'familie', expiresAt: '2027-08-31' },
  );
  assert.equal(verifyStudentLessonToken(token, 'dyr', TEST_SECRET, new Date('2026-11-25T08:00:00Z')).valid, false);
  assert.equal(verifyStudentLessonToken(token, 'familie', TEST_SECRET, new Date('2027-09-01T00:00:00Z')).reason, 'expired');

  await withServer({}, async (origin) => {
    const unauthLink = await fetch(`${origin}/api/license/student-link`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lessonId: 'familie' }),
    });
    assert.equal(unauthLink.status, 401);

    const freeLink = await fetch(`${origin}/api/license/student-link`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lessonId: 'tall' }),
    });
    assert.equal(freeLink.status, 200);
    assert.deepEqual(await freeLink.json(), { url: '/undervisning/tall/elev.html', free: true });

    const validCode = createSchoolLicenseCode({ school: 'Solli skole', expiresAt: '2027-08-31' }, TEST_SECRET);
    const act = await fetch(`${origin}/api/license/activate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: validCode }),
    });
    assert.equal(act.status, 200);
    const teacherCookie = act.headers.get('set-cookie').split(';')[0];

    const linkRes = await fetch(`${origin}/api/license/student-link`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: teacherCookie },
      body: JSON.stringify({ lessonId: 'familie' }),
    });
    assert.equal(linkRes.status, 200);
    const linkData = await linkRes.json();
    assert.equal(linkData.free, false);
    assert.match(linkData.url, /^\/undervisning\/familie\/elev\.html\?elev=SP123E\./u);

    const studentPage = await fetch(`${origin}${linkData.url}`);
    assert.equal(studentPage.status, 200);
    const studentHtml = await studentPage.text();
    assert.match(studentHtml, /Elevside/u);
    assert.equal(studentHtml.includes('For læreren'), false);
    const setStudentCookie = studentPage.headers.get('set-cookie');
    assert.ok(setStudentCookie?.includes('Path=/undervisning/familie/'));
    const studentCookie = setStudentCookie.split(';')[0];

    assert.equal((await fetch(`${origin}/undervisning/familie/familie.mp3`, { headers: { Cookie: studentCookie } })).status, 200);
    assert.equal((await fetch(`${origin}/undervisning/familie/index.html`, { redirect: 'manual', headers: { Cookie: studentCookie } })).status, 302);
    assert.equal((await fetch(`${origin}/undervisning/familie/lyttemanus.txt`, { headers: { Cookie: studentCookie } })).status, 402);
    assert.equal((await fetch(`${origin}/undervisning/familie/partnerkort.html`, { redirect: 'manual', headers: { Cookie: studentCookie } })).status, 302);
    assert.equal((await fetch(`${origin}/undervisning/familie/arbeidsark.html`, { redirect: 'manual', headers: { Cookie: studentCookie } })).status, 302);
    assert.equal((await fetch(`${origin}/undervisning/dyr/elev.html`, { redirect: 'manual', headers: { Cookie: studentCookie } })).status, 302);
  });
});
