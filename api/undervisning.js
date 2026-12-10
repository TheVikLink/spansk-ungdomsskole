import { constants } from 'node:fs';
import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  isFreeLessonId,
  licenseCookieName,
  studentLessonCookieName,
  verifySchoolLicenseCode,
  verifyStudentLessonToken,
} from '../src/domain/school-license.js';

const DEFAULT_UNDERVISNING_DIR = path.join(fileURLToPath(new URL('../', import.meta.url)), 'undervisning');
const LESSON_ID_PATTERN = /^[a-z0-9-]+$/u;
const ASSET_PATTERN = /^(?:index\.html|elev\.html|arbeidsark\.html|partnerkort\.html|partnerkort-a\.html|partnerkort-b\.html|lyttemanus\.txt|[a-z0-9-]+\.mp3)$/u;
const TOP_LEVEL_FILES = new Set(['index.html', 'time.css', 'writing.js', 'pakke.js', 'teacher.js', 'analytics.js']);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.mp3': 'audio/mpeg',
};

function parseCookies(cookieHeader) {
  const result = {};
  for (const entry of String(cookieHeader || '').split(';')) {
    const at = entry.indexOf('=');
    if (at < 0) continue;
    const name = entry.slice(0, at).trim();
    try {
      result[name] = decodeURIComponent(entry.slice(at + 1).trim());
    } catch {}
  }
  return result;
}

function buildCookieHeader(name, value, { maxAgeSeconds, secure, path: cookiePath = '/' }) {
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    `Path=${cookiePath}`,
    `Max-Age=${maxAgeSeconds}`,
    'SameSite=Lax',
    'HttpOnly',
  ];
  if (secure) parts.push('Secure');
  return parts.join('; ');
}

function securityHeaders(extra = {}) {
  const headers = new Headers({
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'same-origin',
    'X-Frame-Options': 'DENY',
    ...extra,
  });
  return headers;
}

export function createUndervisningHandler({
  projectRoot = null,
  getSecret = () => process.env.LICENSE_SIGNING_SECRET || process.env.SESSION_SECRET || '',
  cookieSecure = process.env.NODE_ENV === 'production',
  enforcePaywall = process.env.UNDERVISNING_PAYWALL !== 'false',
} = {}) {
  const customUndervisningDir = projectRoot ? path.resolve(projectRoot, 'undervisning') : null;
  const undervisningDir = customUndervisningDir || DEFAULT_UNDERVISNING_DIR;
  const cookieName = licenseCookieName(cookieSecure);
  const studentCookieName = studentLessonCookieName(cookieSecure);

  const readSecret = () => {
    const value = typeof getSecret === 'function' ? getSecret() : getSecret;
    return typeof value === 'string' ? value.trim() : '';
  };

  const readLicense = (request) => {
    const secret = readSecret();
    if (secret.length < 16) return { valid: false, reason: 'unconfigured' };
    const token = parseCookies(request.headers.get('cookie'))[cookieName];
    if (!token) return { valid: false, reason: 'missing' };
    return verifySchoolLicenseCode(token, secret);
  };

  return async function handleUndervisningRequest(request) {
    const url = new URL(request.url, 'https://www.spansk123.no');
    const rawPathname = url.pathname;

    if (rawPathname === '/undervisning') {
      return new Response(null, { status: 301, headers: securityHeaders({ Location: '/undervisning/' }) });
    }

    if (rawPathname === '/undervisning/') {
      const indexPath = customUndervisningDir
        ? path.join(customUndervisningDir, 'index.html')
        : path.join(DEFAULT_UNDERVISNING_DIR, 'index.html');
      try {
        const body = await readFile(indexPath);
        return new Response(body, {
          status: 200,
          headers: securityHeaders({
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'public, max-age=0, must-revalidate',
          }),
        });
      } catch {
        return new Response('Fant ikke siden.', { status: 404, headers: securityHeaders({ 'Content-Type': 'text/plain; charset=utf-8' }) });
      }
    }

    // Parse lessonId and asset either from query params (Vercel rewrite) or pathname (local dev/tests)
    let segment = url.searchParams.get('lessonId') || '';
    let requestedAsset = url.searchParams.get('asset') || '';
    const originalPath = request.headers.get('x-matched-path') || rawPathname;

    if (!segment && rawPathname.startsWith('/undervisning/')) {
      const rest = rawPathname.slice('/undervisning/'.length);
      const slash = rest.indexOf('/');
      if (slash === -1) {
        segment = rest;
      } else {
        segment = rest.slice(0, slash);
        requestedAsset = rest.slice(slash + 1);
      }
      try {
        segment = decodeURIComponent(segment);
        requestedAsset = decodeURIComponent(requestedAsset);
      } catch {
        return new Response('Fant ikke undervisningstimen.', { status: 404, headers: securityHeaders({ 'Content-Type': 'text/plain; charset=utf-8' }) });
      }
    }

    if (!requestedAsset && TOP_LEVEL_FILES.has(segment)) {
      const topFile = customUndervisningDir
        ? path.resolve(customUndervisningDir, segment)
        : path.resolve(DEFAULT_UNDERVISNING_DIR, segment);
      if (!topFile.startsWith(undervisningDir + path.sep)) {
        return new Response('Fant ikke ressursen.', { status: 404, headers: securityHeaders() });
      }
      try {
        const body = await readFile(topFile);
        const ext = path.extname(topFile).toLowerCase();
        return new Response(body, {
          status: 200,
          headers: securityHeaders({
            'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
            'Cache-Control': 'public, max-age=0, must-revalidate',
          }),
        });
      } catch {
        return new Response('Fant ikke ressursen.', { status: 404, headers: securityHeaders() });
      }
    }

    if (!LESSON_ID_PATTERN.test(segment)) {
      return new Response('Fant ikke undervisningstimen.', {
        status: 404,
        headers: securityHeaders({ 'Content-Type': 'text/plain; charset=utf-8' }),
      });
    }

    const asset = requestedAsset || 'index.html';
    if (!ASSET_PATTERN.test(asset)) {
      return new Response('Fant ikke ressursen.', {
        status: 404,
        headers: securityHeaders({ 'Content-Type': 'text/plain; charset=utf-8' }),
      });
    }

    const resolvedPath = customUndervisningDir
      ? path.resolve(customUndervisningDir, segment, asset)
      : path.resolve(DEFAULT_UNDERVISNING_DIR, segment, asset);
    if (!resolvedPath.startsWith(undervisningDir + path.sep)) {
      return new Response('Fant ikke ressursen.', { status: 404, headers: securityHeaders() });
    }

    try {
      await access(resolvedPath, constants.R_OK);
    } catch {
      return new Response('Fant ikke ressursen.', {
        status: 404,
        headers: securityHeaders({ 'Content-Type': 'text/plain; charset=utf-8' }),
      });
    }

    const free = isFreeLessonId(segment);
    const hasTeacherAccess = !enforcePaywall || free || readLicense(request).valid;
    const isStudentAsset = asset === 'elev.html' || asset.endsWith('.mp3');
    let hasStudentAccess = false;
    let studentSetCookie = null;

    if (!hasTeacherAccess && isStudentAsset) {
      const secret = readSecret();
      const queryToken = asset === 'elev.html' ? (url.searchParams.get('elev') || '').trim() : '';
      if (queryToken) {
        const verifiedStudent = verifyStudentLessonToken(queryToken, segment, secret);
        if (verifiedStudent.valid) {
          const expiryEndMs = Date.parse(`${verifiedStudent.expiresAt}T23:59:59.000Z`);
          const remainingSeconds = Math.floor((expiryEndMs - Date.now()) / 1000);
          const maxAgeSeconds = Math.max(60, Math.min(7 * 86_400, remainingSeconds));
          studentSetCookie = buildCookieHeader(studentCookieName, queryToken, {
            maxAgeSeconds,
            secure: cookieSecure,
            path: `/undervisning/${segment}/`,
          });
          hasStudentAccess = true;
        }
      } else {
        const cookieToken = parseCookies(request.headers.get('cookie'))[studentCookieName];
        if (cookieToken && verifyStudentLessonToken(cookieToken, segment, secret).valid) {
          hasStudentAccess = true;
        }
      }
    }

    if (!(hasTeacherAccess || hasStudentAccess)) {
      if (asset.endsWith('.html')) {
        return new Response(null, {
          status: 302,
          headers: securityHeaders({
            'Cache-Control': 'no-store, private',
            Location: `/undervisning/?las=${encodeURIComponent(segment)}`,
          }),
        });
      }
      return new Response(
        'Denne ressursen krever aktiv skolelisens. Åpne /undervisning/ for å legge inn skolekode eller les mer på /laerer/.',
        {
          status: 402,
          headers: securityHeaders({
            'Cache-Control': 'no-store, private',
            'Content-Type': 'text/plain; charset=utf-8',
          }),
        },
      );
    }

    const missingTrailingSlash = !requestedAsset
      && rawPathname === `/undervisning/${segment}`
      && !originalPath.endsWith('/');
    if (missingTrailingSlash) {
      return new Response(null, {
        status: 302,
        headers: securityHeaders({ Location: `/undervisning/${encodeURIComponent(segment)}/` }),
      });
    }

    const body = await readFile(resolvedPath);
    const ext = path.extname(resolvedPath).toLowerCase();
    const headers = securityHeaders({
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': free ? 'public, max-age=3600' : 'no-store, private',
    });
    if (studentSetCookie) headers.append('Set-Cookie', studentSetCookie);
    return new Response(body, { status: 200, headers });
  };
}

const defaultHandler = createUndervisningHandler();

export async function GET(request) {
  return defaultHandler(request);
}

export async function HEAD(request) {
  const res = await defaultHandler(request);
  return new Response(null, { status: res.status, headers: res.headers });
}
