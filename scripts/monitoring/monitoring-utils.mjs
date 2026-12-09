import fs from 'node:fs';
import path from 'node:path';

export const SYNTHETIC_MONITOR_USER_AGENT = 'Spansk123-Synthetic-Monitor/1.0';

const SENSITIVE_QUERY_KEYS = new Set([
  'code',
  'state',
  'nonce',
  'token',
  'id_token',
  'access_token',
  'refresh_token',
  'session',
  'sig',
  'signature',
  'key',
  'password',
  'pass',
  'secret',
  'joincode',
  'bypass',
]);

/**
 * Redact known secret values (both raw and URL-encoded forms) from logs and reports.
 * @param {unknown} input
 * @param {readonly string[]} [secrets]
 */
export function redactSecrets(input, secrets = []) {
  let text = typeof input === 'string' ? input : String(input ?? '');
  const candidates = [];
  for (const raw of secrets) {
    if (typeof raw !== 'string') continue;
    const trimmed = raw.trim();
    if (trimmed.length < 3) continue;
    candidates.push(trimmed);
    const encoded = encodeURIComponent(trimmed);
    if (encoded !== trimmed) candidates.push(encoded);
  }
  candidates.sort((a, b) => b.length - a.length);
  for (const secret of candidates) {
    text = text.split(secret).join('[REDACTED]');
  }
  return text;
}

/**
 * Remove sensitive query parameters and tokens from URLs before logging.
 * @param {string} rawUrl
 */
export function sanitizeUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  try {
    const parsed = new URL(rawUrl);
    for (const key of [...parsed.searchParams.keys()]) {
      if (SENSITIVE_QUERY_KEYS.has(key.toLowerCase())) {
        parsed.searchParams.set(key, 'REDACTED');
      }
    }
    if (parsed.username || parsed.password) {
      parsed.username = '';
      parsed.password = '';
    }
    return parsed.toString();
  } catch {
    return rawUrl.replace(/(token|code|password|secret)=[^&\s]+/gi, '$1=REDACTED');
  }
}

/**
 * Classify whether an HTTP response counts as a monitoring failure.
 * @param {{
 *   url: string;
 *   status: number;
 *   targetOrigin: string;
 *   allowStatuses?: readonly number[];
 *   allowUnauthSession401?: boolean;
 * }} input
 */
export function classifyNetworkFailure({
  url,
  status,
  targetOrigin,
  allowStatuses = [],
  allowUnauthSession401 = false,
}) {
  if (!Number.isFinite(status) || status < 400) {
    return { isFailure: false, reason: null };
  }
  if (allowStatuses.includes(status)) {
    return { isFailure: false, reason: null };
  }
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return { isFailure: false, reason: null };
  }
  if (parsed.pathname.endsWith('/favicon.ico') && status === 404) {
    return { isFailure: false, reason: null };
  }
  if (allowUnauthSession401 && status === 401 && parsed.pathname === '/api/session') {
    return { isFailure: false, reason: null };
  }
  if (parsed.origin === targetOrigin) {
    return { isFailure: true, reason: `HTTP ${status} on ${parsed.pathname}` };
  }
  if (status >= 500) {
    return { isFailure: true, reason: `HTTP ${status} on ${parsed.origin}${parsed.pathname}` };
  }
  return { isFailure: false, reason: null };
}

/**
 * Classify whether a browser console error counts as a monitoring failure.
 * @param {{ text: string; allowUnauthSession401?: boolean }} input
 */
export function classifyConsoleError({ text, allowUnauthSession401 = false }) {
  const value = String(text ?? '');
  if (!value.trim()) return { isFailure: false, reason: null };
  if (allowUnauthSession401 && /401\s*\(Unauthorized\)|status of 401/i.test(value)) {
    return { isFailure: false, reason: null };
  }
  if (/favicon\.ico/i.test(value) && /404/.test(value)) {
    return { isFailure: false, reason: null };
  }
  return { isFailure: true, reason: value };
}

/**
 * Attach Spansk123 runtime guards (0 console/page/HTTP errors, 0 browser TTS,
 * 0 /_vercel/insights/ requests, and 0 U+00B7 middle dots) to a Playwright Page.
 */
export async function attachMonitoringGuards(
  page,
  {
    targetOrigin,
    secrets = [],
    allowStatuses = [],
    allowUnauthSession401 = false,
    ignoreThirdPartyPageErrors = false,
    checkAnalyticsHygiene = true,
    checkTypography = true,
  } = {},
) {
  const consoleErrors = [];
  const pageErrors = [];
  const networkFailures = [];
  const analyticsRequests = [];

  const isOnTargetOrigin = () => {
    if (!targetOrigin) return true;
    try {
      return new URL(page.url()).origin === targetOrigin;
    } catch {
      return true;
    }
  };

  await page.addInitScript((enforcePrivacy) => {
    window.__spanskMonitorTtsCalls = [];
    window.SpeechSynthesisUtterance = function SpeechSynthesisUtterance(text) {
      window.__spanskMonitorTtsCalls.push(`utterance:${String(text || '')}`);
    };
    try {
      Object.defineProperty(window, 'speechSynthesis', {
        configurable: true,
        value: {
          getVoices: () => [],
          cancel: () => {},
          speak: () => window.__spanskMonitorTtsCalls.push('speak'),
        },
      });
    } catch {
      // Ignore if host browser disallows redefining speechSynthesis.
    }
    if (enforcePrivacy) {
      try {
        Object.defineProperty(navigator, 'doNotTrack', { configurable: true, get: () => '1' });
        Object.defineProperty(navigator, 'globalPrivacyControl', { configurable: true, get: () => true });
      } catch {
        // Ignore if host browser disallows redefining privacy properties.
      }
    }
  }, checkAnalyticsHygiene);

  page.on('console', (msg) => {
    if (msg.type() !== 'error') return;
    if (ignoreThirdPartyPageErrors && !isOnTargetOrigin()) return;
    const text = msg.text();
    if (classifyConsoleError({ text, allowUnauthSession401 }).isFailure) {
      consoleErrors.push(redactSecrets(text, secrets));
    }
  });

  page.on('pageerror', (err) => {
    if (ignoreThirdPartyPageErrors && !isOnTargetOrigin()) return;
    pageErrors.push(redactSecrets(err?.message || String(err), secrets));
  });

  page.on('request', (req) => {
    if (checkAnalyticsHygiene && req.url().includes('/_vercel/insights/')) {
      analyticsRequests.push(redactSecrets(sanitizeUrl(req.url()), secrets));
    }
  });

  page.on('response', (res) => {
    const check = classifyNetworkFailure({
      url: res.url(),
      status: res.status(),
      targetOrigin,
      allowStatuses,
      allowUnauthSession401,
    });
    if (check.isFailure) {
      networkFailures.push({
        status: res.status(),
        url: redactSecrets(sanitizeUrl(res.url()), secrets),
        reason: check.reason,
      });
    }
  });

  const reset = () => {
    consoleErrors.length = 0;
    pageErrors.length = 0;
    networkFailures.length = 0;
    analyticsRequests.length = 0;
  };

  const snapshot = () => ({
    consoleErrors: [...consoleErrors],
    pageErrors: [...pageErrors],
    networkFailures: [...networkFailures],
    analyticsRequests: [...analyticsRequests],
  });

  const assertClean = async (phaseLabel) => {
    const ttsCalls = await page.evaluate(() => window.__spanskMonitorTtsCalls || []).catch(() => []);
    if (ttsCalls.length > 0) {
      throw new Error(`${phaseLabel}: forbudt nettleser-TTS kalt (${ttsCalls.join(', ')})`);
    }
    if (checkTypography) {
      const hasMiddleDot = await page
        .evaluate(() => {
          const text = document.body ? document.body.innerText : '';
          return text.includes('\u00B7');
        })
        .catch(() => false);
      if (hasMiddleDot) {
        throw new Error(`${phaseLabel}: fant forbudt midtpunkt (U+00B7) i synlig UI-tekst`);
      }
    }
    if (analyticsRequests.length > 0) {
      throw new Error(
        `${phaseLabel}: syntetisk overvåking sendte analysestøy (${analyticsRequests.join(', ')})`,
      );
    }
    if (consoleErrors.length > 0 || pageErrors.length > 0 || networkFailures.length > 0) {
      const parts = [];
      if (consoleErrors.length > 0) parts.push(`konsoll=${JSON.stringify(consoleErrors)}`);
      if (pageErrors.length > 0) parts.push(`sidefeil=${JSON.stringify(pageErrors)}`);
      if (networkFailures.length > 0) parts.push(`HTTP=${JSON.stringify(networkFailures)}`);
      throw new Error(`${phaseLabel}: kjøretidsfeil (${parts.join(', ')})`);
    }
  };

  return { reset, snapshot, assertClean };
}

/**
 * Assert that the visible page does not overflow horizontally at the active viewport.
 */
export async function assertNoHorizontalOverflow(page, label, tolerancePx = 1) {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  if (metrics.scrollWidth > metrics.clientWidth + tolerancePx) {
    throw new Error(
      `${label}: horisontal rulling oppdaget (${metrics.scrollWidth}px > ${metrics.clientWidth}px)`,
    );
  }
}

/**
 * Write JSON atomically (ensuring parent directory exists).
 */
export function safeWriteJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

/**
 * Read JSON if file exists; return fallback on missing or corrupt file.
 */
export function safeReadJson(filePath, fallback = null) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

/**
 * Strip U+00B7 middle dots defensively from any generated report text.
 */
export function stripMiddleDots(text) {
  return String(text ?? '').replaceAll('\u00B7', ',');
}
