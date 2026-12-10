import { constants } from 'node:fs';
import { access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  FREE_SAMPLE_LESSON_IDS,
  createStudentLessonToken,
  isFreeLessonId,
  licenseCookieName,
  verifySchoolLicenseCode,
} from '../src/domain/school-license.js';

const DEFAULT_UNDERVISNING_DIR = path.join(fileURLToPath(new URL('../', import.meta.url)), 'undervisning');
const LESSON_ID_PATTERN = /^[a-z0-9-]+$/u;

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

function jsonResponse(payload, { status = 200, setCookie = null } = {}) {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store, private',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'same-origin',
    'X-Frame-Options': 'DENY',
  });
  if (setCookie) headers.append('Set-Cookie', setCookie);
  return new Response(JSON.stringify(payload), { status, headers });
}

async function readJsonBody(request, maxBytes = 2048) {
  const text = await request.text();
  if (Buffer.byteLength(text, 'utf8') > maxBytes) {
    return { ok: false, status: 413 };
  }
  if (!text.trim()) return { ok: true, data: {} };
  try {
    const data = JSON.parse(text);
    return { ok: true, data: data && typeof data === 'object' ? data : {} };
  } catch {
    return { ok: false, status: 400 };
  }
}

export function createLicenseHandler({
  projectRoot = null,
  getSecret = () => process.env.LICENSE_SIGNING_SECRET || process.env.SESSION_SECRET || '',
  cookieSecure = process.env.NODE_ENV === 'production',
  enforcePaywall = process.env.UNDERVISNING_PAYWALL !== 'false',
} = {}) {
  const customUndervisningDir = projectRoot ? path.resolve(projectRoot, 'undervisning') : null;
  const undervisningDir = customUndervisningDir || DEFAULT_UNDERVISNING_DIR;
  const cookieName = licenseCookieName(cookieSecure);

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

  return async function handleLicenseRequest(request) {
    const url = new URL(request.url, 'https://www.spansk123.no');
    const action = (url.searchParams.get('action') || url.pathname.replace(/^\/api\/license\/?/u, '').replace(/\/+$/u, '')).trim();
    const method = (request.method || 'GET').toUpperCase();

    if (method === 'GET' && action === 'status') {
      const verified = readLicense(request);
      if (verified.valid) {
        return jsonResponse({
          active: true,
          enforcePaywall,
          ...verified.license,
          freeLessonIds: FREE_SAMPLE_LESSON_IDS,
        });
      }
      return jsonResponse({
        active: false,
        enforcePaywall,
        freeLessonIds: FREE_SAMPLE_LESSON_IDS,
      });
    }

    if (method === 'POST' && action === 'activate') {
      const secret = readSecret();
      if (secret.length < 16) {
        return jsonResponse({ error: 'Lisenssystemet er ikke konfigurert på denne serveren.' }, { status: 503 });
      }
      const parsed = await readJsonBody(request);
      if (!parsed.ok) {
        return jsonResponse({ error: 'Ugyldig forespørsel.' }, { status: parsed.status });
      }
      const code = typeof parsed.data?.code === 'string' ? parsed.data.code.trim() : '';
      const verified = verifySchoolLicenseCode(code, secret);
      if (!verified.valid) {
        const errorMessage = verified.reason === 'expired'
          ? 'Skolekoden er utløpt. Kontakt ole@spansk123.no for fornyelse.'
          : 'Ugyldig skolekode. Kontroller at hele koden ble limt inn riktig.';
        return jsonResponse({ error: errorMessage }, { status: 400 });
      }

      const expiryEndMs = Date.parse(`${verified.license.expiresAt}T23:59:59.000Z`);
      const remainingSeconds = Math.floor((expiryEndMs - Date.now()) / 1000);
      const maxAgeSeconds = Math.max(60, Math.min(180 * 86_400, remainingSeconds));
      return jsonResponse(
        { active: true, ...verified.license },
        { setCookie: buildCookieHeader(cookieName, code, { maxAgeSeconds, secure: cookieSecure }) },
      );
    }

    if (method === 'POST' && action === 'deactivate') {
      return jsonResponse(
        { active: false },
        { setCookie: buildCookieHeader(cookieName, '', { maxAgeSeconds: 0, secure: cookieSecure }) },
      );
    }

    if (method === 'POST' && action === 'student-link') {
      const parsed = await readJsonBody(request);
      if (!parsed.ok) {
        return jsonResponse({ error: 'Ugyldig forespørsel.' }, { status: parsed.status });
      }
      const lessonId = typeof parsed.data?.lessonId === 'string' ? parsed.data.lessonId.trim() : '';
      if (!LESSON_ID_PATTERN.test(lessonId)) {
        return jsonResponse({ error: 'Fant ikke undervisningstimen.' }, { status: 404 });
      }
      const elevPath = customUndervisningDir
        ? path.resolve(customUndervisningDir, lessonId, 'elev.html')
        : path.resolve(DEFAULT_UNDERVISNING_DIR, lessonId, 'elev.html');
      if (!elevPath.startsWith(undervisningDir + path.sep)) {
        return jsonResponse({ error: 'Fant ikke undervisningstimen.' }, { status: 404 });
      }
      try {
        await access(elevPath, constants.R_OK);
      } catch {
        return jsonResponse({ error: 'Fant ikke undervisningstimen.' }, { status: 404 });
      }
      if (!enforcePaywall || isFreeLessonId(lessonId)) {
        return jsonResponse({ url: `/undervisning/${lessonId}/elev.html`, free: true });
      }
      const verified = readLicense(request);
      if (!verified.valid) {
        return jsonResponse({ error: 'Aktiver skolekode på /undervisning/ først.' }, { status: 401 });
      }
      const secret = readSecret();
      const sevenDaysAhead = new Date(Date.now() + 7 * 86_400_000).toISOString().slice(0, 10);
      const expiresAt = verified.license.expiresAt < sevenDaysAhead ? verified.license.expiresAt : sevenDaysAhead;
      const token = createStudentLessonToken({ lessonId, expiresAt }, secret);
      return jsonResponse({
        url: `/undervisning/${lessonId}/elev.html?elev=${encodeURIComponent(token)}`,
        expiresAt,
        free: false,
      });
    }

    return jsonResponse({ error: 'Fant ikke endepunktet.' }, { status: 404 });
  };
}

const defaultHandler = createLicenseHandler();

export async function GET(request) {
  return defaultHandler(request);
}

export async function POST(request) {
  return defaultHandler(request);
}
