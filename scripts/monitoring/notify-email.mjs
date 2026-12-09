#!/usr/bin/env node

import fs from 'node:fs';
import net from 'node:net';
import tls from 'node:tls';
import { pathToFileURL } from 'node:url';
import { redactSecrets, stripMiddleDots } from './monitoring-utils.mjs';

const LOOPBACK_HOSTS = new Set(['127.0.0.1', 'localhost', '::1']);

function cleanHeaderValue(value) {
  return stripMiddleDots(String(value ?? '')).replace(/[\r\n]+/g, ' ').trim();
}

function encodeMimeHeaderWord(value) {
  const cleaned = cleanHeaderValue(value);
  if (/^[\x20-\x7E]*$/.test(cleaned)) return cleaned;
  return `=?UTF-8?B?${Buffer.from(cleaned, 'utf8').toString('base64')}?=`;
}

function formatFromHeader(fromRaw) {
  const cleaned = cleanHeaderValue(fromRaw);
  const match = cleaned.match(/^(.*?)<([^<>@\s]+@[^<>@\s]+)>$/);
  if (!match) return cleaned;
  const displayName = match[1].trim().replace(/^"(.*)"$/, '$1');
  const address = match[2].trim();
  if (!displayName) return `<${address}>`;
  return `${encodeMimeHeaderWord(displayName)} <${address}>`;
}

function extractEnvelopeAddress(raw) {
  const cleaned = cleanHeaderValue(raw);
  const angleMatch = cleaned.match(/<([^<>@\s]+@[^<>@\s]+)>/);
  const candidate = angleMatch ? angleMatch[1].trim() : cleaned;
  if (!/^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(candidate)) {
    throw new Error(`Ugyldig e-postadresse i SMTP-konfigurasjon: "${cleaned}"`);
  }
  return candidate;
}

function escapeHtml(text) {
  return stripMiddleDots(String(text ?? ''))
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Resolve SMTP configuration for Gmail (default) or any custom SMTP server.
 * Minimal setup for Gmail: SMTP_USER + SMTP_PASS (16-char Google App Password).
 * @param {Record<string, string | undefined>} [env]
 */
export function resolveEmailConfig(env = process.env) {
  const user = env.SMTP_USER?.trim() || '';
  const rawPass = env.SMTP_PASS?.trim() || '';
  const host = (env.SMTP_HOST?.trim() || 'smtp.gmail.com').toLowerCase();
  const isLoopback = LOOPBACK_HOSTS.has(host);
  const allowInsecureLoopback = isLoopback && env.SMTP_ALLOW_INSECURE_LOOPBACK === 'true';

  // Gmail App Passwords are often copied with spaces ("abcd efgh ijkl mnop").
  const pass = host === 'smtp.gmail.com' ? rawPass.replace(/\s+/g, '') : rawPass;

  const missing = [];
  if (!user && !allowInsecureLoopback) missing.push('SMTP_USER');
  if (!pass && !allowInsecureLoopback) missing.push('SMTP_PASS');

  if (missing.length > 0) {
    return { configured: false, missing };
  }

  const rawPort = env.SMTP_PORT?.trim();
  const parsedPort = rawPort ? Number.parseInt(rawPort, 10) : (allowInsecureLoopback ? 2525 : 465);
  const port = Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort <= 65535 ? parsedPort : 465;

  const explicitSecure = env.SMTP_SECURE?.trim().toLowerCase();
  let secureMode;
  if (allowInsecureLoopback) {
    secureMode = 'plain';
  } else if (explicitSecure === 'true' || (explicitSecure === undefined && port === 465)) {
    secureMode = 'tls';
  } else {
    secureMode = 'starttls';
  }

  const toRaw = env.ALERT_EMAIL_TO?.trim() || user;
  const recipients = toRaw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .map(extractEnvelopeAddress);

  if (recipients.length === 0) {
    return { configured: false, missing: ['ALERT_EMAIL_TO'] };
  }

  const fromDisplay = env.ALERT_EMAIL_FROM?.trim()
    || (user ? `Spansk på 1-2-3 Overvåking <${user}>` : 'Spansk på 1-2-3 Overvåking <monitor@localhost.local>');
  const fromEnvelope = extractEnvelopeAddress(fromDisplay);

  return {
    configured: true,
    host,
    port,
    secureMode,
    user,
    pass,
    fromHeader: formatFromHeader(fromDisplay),
    fromEnvelope,
    recipients,
  };
}

/**
 * Build an RFC 5322 UTF-8 multipart/alternative email message with dot-stuffing ready for SMTP DATA.
 */
export function buildMimeMessage({ fromHeader, recipients, subject, text, html, date = new Date() }) {
  const boundary = `spansk123-monitor-${date.getTime().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  const cleanText = stripMiddleDots(String(text ?? '')).replace(/\r?\n/g, '\r\n');
  const cleanHtml = stripMiddleDots(
    html || `<pre style="font-family: ui-monospace, Menlo, monospace; white-space: pre-wrap;">${escapeHtml(text)}</pre>`,
  ).replace(/\r?\n/g, '\r\n');

  const lines = [
    `Date: ${date.toUTCString()}`,
    `From: ${fromHeader}`,
    `To: ${recipients.join(', ')}`,
    `Subject: ${encodeMimeHeaderWord(subject)}`,
    'MIME-Version: 1.0',
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    '',
    `--${boundary}`,
    'Content-Type: text/plain; charset=utf-8',
    'Content-Transfer-Encoding: base64',
    '',
    ...chunkBase64(Buffer.from(cleanText, 'utf8').toString('base64')),
    `--${boundary}`,
    'Content-Type: text/html; charset=utf-8',
    'Content-Transfer-Encoding: base64',
    '',
    ...chunkBase64(Buffer.from(cleanHtml, 'utf8').toString('base64')),
    `--${boundary}--`,
    '',
  ];

  // RFC 5321 dot-stuffing on lines starting with '.'
  return lines.map((line) => (line.startsWith('.') ? `.${line}` : line)).join('\r\n');
}

function chunkBase64(encoded, width = 76) {
  const chunks = [];
  for (let i = 0; i < encoded.length; i += width) {
    chunks.push(encoded.slice(i, i + width));
  }
  return chunks.length ? chunks : [''];
}

class SmtpLineReader {
  constructor(socket, timeoutMs) {
    this.socket = socket;
    this.timeoutMs = timeoutMs;
    this.buffer = '';
    this.lines = [];
    this.waiters = [];
    this.closedError = null;
    this.onData = (chunk) => {
      this.buffer += chunk.toString('utf8');
      let idx;
      while ((idx = this.buffer.indexOf('\n')) >= 0) {
        const line = this.buffer.slice(0, idx).replace(/\r$/, '');
        this.buffer = this.buffer.slice(idx + 1);
        if (this.waiters.length > 0) {
          this.waiters.shift().resolve(line);
        } else {
          this.lines.push(line);
        }
      }
    };
    this.onError = (err) => {
      this.closedError = err;
      while (this.waiters.length > 0) {
        this.waiters.shift().reject(err);
      }
    };
    this.onClose = () => {
      const err = this.closedError || new Error('SMTP-tilkoblingen ble lukket uventet.');
      this.closedError = err;
      while (this.waiters.length > 0) {
        this.waiters.shift().reject(err);
      }
    };
    this.attach(socket);
  }

  attach(socket) {
    this.socket = socket;
    socket.on('data', this.onData);
    socket.on('error', this.onError);
    socket.on('close', this.onClose);
  }

  detach() {
    this.socket.off('data', this.onData);
    this.socket.off('error', this.onError);
    this.socket.off('close', this.onClose);
  }

  nextLine() {
    if (this.lines.length > 0) {
      return Promise.resolve(this.lines.shift());
    }
    if (this.closedError) {
      return Promise.reject(this.closedError);
    }
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        const idx = this.waiters.indexOf(entry);
        if (idx >= 0) this.waiters.splice(idx, 1);
        reject(new Error(`SMTP-tidsavbrudd etter ${this.timeoutMs} ms`));
      }, this.timeoutMs);
      const entry = {
        resolve: (val) => {
          clearTimeout(timer);
          resolve(val);
        },
        reject: (err) => {
          clearTimeout(timer);
          reject(err);
        },
      };
      this.waiters.push(entry);
    });
  }

  async readResponse() {
    const responseLines = [];
    let code = 0;
    while (true) {
      const line = await this.nextLine();
      responseLines.push(line);
      const match = line.match(/^(\d{3})([ -])(.*)$/);
      if (!match) {
        throw new Error(`Uventet SMTP-svar: ${line}`);
      }
      code = Number.parseInt(match[1], 10);
      if (match[2] === ' ') {
        return { code, lines: responseLines, text: responseLines.join('\n') };
      }
    }
  }
}

function writeAll(socket, data) {
  return new Promise((resolve, reject) => {
    socket.write(data, 'utf8', (err) => (err ? reject(err) : resolve()));
  });
}

function connectSocket(config, timeoutMs) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      socket.destroy();
      reject(new Error(`Kunne ikke koble til SMTP ${config.host}:${config.port} innen ${timeoutMs} ms`));
    }, timeoutMs);

    const onReady = () => {
      clearTimeout(timer);
      resolve(socket);
    };
    const onErr = (err) => {
      clearTimeout(timer);
      reject(err);
    };

    const socket = config.secureMode === 'tls'
      ? tls.connect({ host: config.host, port: config.port, servername: config.host, minVersion: 'TLSv1.2' }, onReady)
      : net.connect({ host: config.host, port: config.port }, onReady);

    socket.once('error', onErr);
  });
}

function upgradeToTls(rawSocket, host, timeoutMs) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      tlsSocket.destroy();
      reject(new Error(`STARTTLS-oppgradering mot ${host} fikk tidsavbrudd`));
    }, timeoutMs);
    const tlsSocket = tls.connect(
      { socket: rawSocket, servername: host, minVersion: 'TLSv1.2' },
      () => {
        clearTimeout(timer);
        resolve(tlsSocket);
      },
    );
    tlsSocket.once('error', (err) => {
      clearTimeout(timer);
      reject(err);
    });
  });
}

function assertCode(resp, allowedCodes, stepLabel) {
  if (!allowedCodes.includes(resp.code)) {
    throw new Error(`SMTP-feil i steg ${stepLabel}: fikk ${resp.code} (${resp.text})`);
  }
}

/**
 * Send an email using pure Node.js SMTP (TLS 465, STARTTLS 587, or loopback plain for tests).
 */
export async function sendMonitoringEmail({
  subject,
  text,
  html,
  env = process.env,
  secrets = [],
  timeoutMs = 20_000,
  dryRun = false,
}) {
  const config = resolveEmailConfig(env);
  if (!config.configured) {
    return { sent: false, skipped: true, reason: `Mangler ${config.missing.join(', ')}` };
  }

  const allSecrets = [...secrets, config.pass].filter(Boolean);
  const safeSubject = stripMiddleDots(redactSecrets(subject, allSecrets));
  const safeText = stripMiddleDots(redactSecrets(text, allSecrets));
  const safeHtml = html ? stripMiddleDots(redactSecrets(html, allSecrets)) : undefined;

  if (dryRun) {
    return {
      sent: false,
      dryRun: true,
      host: config.host,
      port: config.port,
      secureMode: config.secureMode,
      recipients: config.recipients,
      subject: safeSubject,
      text: safeText,
    };
  }

  let socket = await connectSocket(config, timeoutMs);
  const reader = new SmtpLineReader(socket, timeoutMs);

  const sendCmd = async (command, allowedCodes, label) => {
    await writeAll(socket, `${command}\r\n`);
    const resp = await reader.readResponse();
    assertCode(resp, allowedCodes, label);
    return resp;
  };

  try {
    const greeting = await reader.readResponse();
    assertCode(greeting, [220], 'GREETING');

    let ehlo = await sendCmd('EHLO spansk123-monitor.local', [250], 'EHLO');

    if (config.secureMode === 'starttls') {
      await sendCmd('STARTTLS', [220], 'STARTTLS');
      reader.detach();
      socket = await upgradeToTls(socket, config.host, timeoutMs);
      reader.attach(socket);
      ehlo = await sendCmd('EHLO spansk123-monitor.local', [250], 'EHLO-TLS');
    }

    if (config.user && config.pass) {
      const caps = ehlo.text.toUpperCase();
      if (caps.includes('AUTH') && caps.includes('PLAIN')) {
        const token = Buffer.from(`\u0000${config.user}\u0000${config.pass}`, 'utf8').toString('base64');
        await sendCmd(`AUTH PLAIN ${token}`, [235], 'AUTH-PLAIN');
      } else {
        await sendCmd('AUTH LOGIN', [334], 'AUTH-LOGIN');
        await sendCmd(Buffer.from(config.user, 'utf8').toString('base64'), [334], 'AUTH-USER');
        await sendCmd(Buffer.from(config.pass, 'utf8').toString('base64'), [235], 'AUTH-PASS');
      }
    }

    await sendCmd(`MAIL FROM:<${config.fromEnvelope}>`, [250], 'MAIL-FROM');
    for (const recipient of config.recipients) {
      await sendCmd(`RCPT TO:<${recipient}>`, [250, 251], 'RCPT-TO');
    }

    await sendCmd('DATA', [354], 'DATA-START');
    const mime = buildMimeMessage({
      fromHeader: config.fromHeader,
      recipients: config.recipients,
      subject: safeSubject,
      text: safeText,
      html: safeHtml,
    });
    await writeAll(socket, `${mime}\r\n.\r\n`);
    const dataResp = await reader.readResponse();
    assertCode(dataResp, [250], 'DATA-END');

    await sendCmd('QUIT', [221, 250], 'QUIT').catch(() => undefined);
    return {
      sent: true,
      host: config.host,
      port: config.port,
      recipients: config.recipients,
      subject: safeSubject,
    };
  } catch (error) {
    throw new Error(redactSecrets(error instanceof Error ? error.message : String(error), allSecrets));
  } finally {
    reader.detach();
    socket.destroy();
  }
}

function renderEmailShell({ heading, accentColor, subtitle, rows, bodyBlocks = [], runUrl, footerLinks = [] }) {
  const rowHtml = rows
    .map(
      ({ label, value }) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-weight:600;color:#374151;width:36%;">${escapeHtml(label)}</td><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#111827;">${escapeHtml(value)}</td></tr>`,
    )
    .join('');

  const extraHtml = bodyBlocks
    .map(
      (block) =>
        `<div style="margin-top:14px;padding:12px 14px;background:#f9fafb;border-radius:8px;border:1px solid #e5e7eb;font-size:14px;line-height:1.5;color:#1f2937;">${block}</div>`,
    )
    .join('');

  const linkItems = [
    ...(runUrl ? [{ label: 'Åpne GitHub Actions-kjøring', href: runUrl }] : []),
    ...footerLinks,
  ]
    .map(
      (item) =>
        `<a href="${escapeHtml(item.href)}" style="color:#b91c1c;text-decoration:underline;margin-right:14px;">${escapeHtml(item.label)}</a>`,
    )
    .join('');

  return `<!doctype html>
<html lang="nb">
<body style="margin:0;padding:24px;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#111827;">
  <div style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
    <div style="background:${accentColor};color:#ffffff;padding:18px 22px;">
      <div style="font-size:18px;font-weight:700;">${escapeHtml(heading)}</div>
      ${subtitle ? `<div style="font-size:13px;opacity:0.92;margin-top:4px;">${escapeHtml(subtitle)}</div>` : ''}
    </div>
    <div style="padding:20px 22px;">
      <table style="width:100%;border-collapse:collapse;font-size:14px;">${rowHtml}</table>
      ${extraHtml}
      ${linkItems ? `<div style="margin-top:18px;font-size:13px;">${linkItems}</div>` : ''}
    </div>
  </div>
</body>
</html>`;
}

export function formatAlertEmail({
  title,
  environment = 'prod',
  summary,
  details = '',
  runUrl = '',
  dateIso = new Date().toISOString().slice(0, 10),
  secrets = [],
}) {
  const safeTitle = stripMiddleDots(redactSecrets(title, secrets));
  const safeSummary = stripMiddleDots(redactSecrets(summary, secrets));
  const safeDetails = stripMiddleDots(redactSecrets(details, secrets));

  const subject = `[Spansk123 FEIL] ${safeTitle} (${environment}, ${dateIso})`;
  const textLines = [
    `${safeTitle} (${environment})`,
    `Dato: ${dateIso}`,
    `Oppsummering: ${safeSummary}`,
    ...(safeDetails ? ['', 'Detaljer:', safeDetails] : []),
    ...(runUrl ? ['', `GitHub Actions: ${runUrl}`] : []),
  ];

  const html = renderEmailShell({
    heading: safeTitle,
    accentColor: '#b91c1c',
    subtitle: `Miljø: ${environment}, dato: ${dateIso}`,
    rows: [
      { label: 'Status', value: 'FEILET' },
      { label: 'Oppsummering', value: safeSummary },
    ],
    bodyBlocks: safeDetails
      ? [`<pre style="margin:0;white-space:pre-wrap;font-family:ui-monospace,Menlo,monospace;font-size:12px;">${escapeHtml(safeDetails)}</pre>`]
      : [],
    runUrl,
  });

  return { subject, text: textLines.join('\n'), html };
}

export function formatCohortFailureEmail({ target, journal, runUrl = '', secrets = [] }) {
  const dateIso = journal?.date || new Date().toISOString().slice(0, 10);
  const results = Array.isArray(journal?.personas) ? journal.personas : [];
  const failed = results.filter((item) => !item.ok && !item.skipped);
  const summary = failed.length
    ? `${failed.length} av ${results.length} lokale personaer feilet: ${failed.map((f) => f.id).join(', ')}`
    : journal?.error || 'Levende lokal-kohort feilet.';

  const detailLines = failed.map(
    (item) => `- ${item.id} (${item.viewportLabel || 'ukjent'}): ${item.error || 'ukjent feil'}`,
  );

  return formatAlertEmail({
    title: 'Levende lokal-kohort feilet',
    environment: target || 'https://www.spansk123.no',
    summary,
    details: detailLines.join('\n'),
    runUrl,
    dateIso,
    secrets,
  });
}

export function formatFeideFailureEmail({ target, journal, runUrl = '', secrets = [] }) {
  const dateIso = journal?.date || new Date().toISOString().slice(0, 10);
  const summary = journal?.error || 'Daglig levende Feide-elev feilet.';
  const detailLines = [
    `Mål: ${target || journal?.target || 'https://app.spansk123.no'}`,
    `Fase nådd: ${journal?.phaseReached || 'ukjent'}`,
    `Lekser lest: ${journal?.assignmentsVisible ?? 0}`,
    `Svar sendt: ${journal?.answersSubmitted ?? 0}`,
    `Gjenværende kapasitet i leksebank: ${journal?.remainingBankAttempts ?? 'ukjent'}`,
    `Eksport uten råtekst bekreftet: ${journal?.exportVerified ? 'ja' : 'nei'}`,
    `Utlogging bekreftet: ${journal?.logoutVerified ? 'ja' : 'nei'}`,
  ];

  return formatAlertEmail({
    title: 'Levende Feide-elev feilet',
    environment: target || 'https://app.spansk123.no',
    summary,
    details: detailLines.join('\n'),
    runUrl,
    dateIso,
    secrets,
  });
}

export function formatDailyHealthReportEmail({
  dateIso = new Date().toISOString().slice(0, 10),
  checks = [],
  warnings = [],
  runUrl = '',
}) {
  const hasFailure = checks.some((item) => item.level === 'fail');
  const hasWarning = !hasFailure && (checks.some((item) => item.level === 'warn') || warnings.length > 0);
  const statusTag = hasFailure ? 'FEIL' : hasWarning ? 'ADVARSEL' : 'OK';
  const accentColor = hasFailure ? '#b91c1c' : hasWarning ? '#b45309' : '#15803d';

  const subject = `[Spansk123 ${statusTag}] Morgenrapport ${dateIso}`;
  const textLines = [
    `Spansk på 1-2-3 morgenrapport (${dateIso})`,
    `Samlet status: ${statusTag}`,
    '',
    ...checks.map((item) => `- ${item.label}: ${item.value}`),
    ...(warnings.length ? ['', 'Merknader:', ...warnings.map((w) => `- ${w}`)] : []),
    ...(runUrl ? ['', `Workflow-logg: ${runUrl}`] : []),
    'Nettside: https://www.spansk123.no',
    'Staging skole: https://app.spansk123.no/school',
  ];

  const html = renderEmailShell({
    heading: `Spansk på 1-2-3 morgenrapport (${statusTag})`,
    accentColor,
    subtitle: `Daglig statusoversikt for ${dateIso}`,
    rows: checks.map((item) => ({ label: item.label, value: item.value })),
    bodyBlocks: warnings.length
      ? [`<strong>Merknader:</strong><ul style="margin:6px 0 0 18px;padding:0;">${warnings.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}</ul>`]
      : [],
    runUrl,
    footerLinks: [
      { label: 'www.spansk123.no', href: 'https://www.spansk123.no' },
      { label: 'Staging skole', href: 'https://app.spansk123.no/school' },
    ],
  });

  return { subject, text: textLines.join('\n'), html };
}

function parseCliArgs(argv) {
  const opts = {
    kind: 'alert',
    title: 'Overvåkingsvarsel',
    environment: 'prod',
    summary: '',
    details: '',
    journalPath: '',
    reportPath: '',
    target: '',
    runUrl: process.env.MONITOR_RUN_URL || '',
    dryRun: false,
    requireConfigured: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--kind' && argv[i + 1]) opts.kind = argv[++i];
    else if (arg === '--title' && argv[i + 1]) opts.title = argv[++i];
    else if (arg === '--environment' && argv[i + 1]) opts.environment = argv[++i];
    else if (arg === '--summary' && argv[i + 1]) opts.summary = argv[++i];
    else if (arg === '--details' && argv[i + 1]) opts.details = argv[++i];
    else if (arg === '--journal' && argv[i + 1]) opts.journalPath = argv[++i];
    else if (arg === '--report' && argv[i + 1]) opts.reportPath = argv[++i];
    else if (arg === '--target' && argv[i + 1]) opts.target = argv[++i];
    else if (arg === '--run-url' && argv[i + 1]) opts.runUrl = argv[++i];
    else if (arg === '--dry-run') opts.dryRun = true;
    else if (arg === '--require-configured') opts.requireConfigured = true;
  }
  return opts;
}

async function runCli() {
  const opts = parseCliArgs(process.argv.slice(2));
  const config = resolveEmailConfig(process.env);
  if (!config.configured) {
    console.log(`SMTP er ikke konfigurert (mangler ${config.missing.join(', ')}); hopper over e-postvarsling.`);
    if (opts.requireConfigured) process.exit(1);
    return;
  }

  let message;
  if (opts.kind === 'cohort-failure') {
    const journal = opts.journalPath && fs.existsSync(opts.journalPath)
      ? JSON.parse(fs.readFileSync(opts.journalPath, 'utf8'))
      : null;
    message = formatCohortFailureEmail({ target: opts.target || opts.environment, journal, runUrl: opts.runUrl });
  } else if (opts.kind === 'feide-failure') {
    const journal = opts.journalPath && fs.existsSync(opts.journalPath)
      ? JSON.parse(fs.readFileSync(opts.journalPath, 'utf8'))
      : null;
    message = formatFeideFailureEmail({ target: opts.target || opts.environment, journal, runUrl: opts.runUrl });
  } else if (opts.kind === 'daily-report') {
    const report = opts.reportPath && fs.existsSync(opts.reportPath)
      ? JSON.parse(fs.readFileSync(opts.reportPath, 'utf8'))
      : { checks: [], warnings: [] };
    message = formatDailyHealthReportEmail({
      dateIso: report.dateIso || new Date().toISOString().slice(0, 10),
      checks: report.checks || [],
      warnings: report.warnings || [],
      runUrl: opts.runUrl || report.runUrl || '',
    });
  } else {
    message = formatAlertEmail({
      title: opts.title,
      environment: opts.environment,
      summary: opts.summary || 'Overvåkingsjobben feilet.',
      details: opts.details,
      runUrl: opts.runUrl,
    });
  }

  const result = await sendMonitoringEmail({
    subject: message.subject,
    text: message.text,
    html: message.html,
    dryRun: opts.dryRun,
  });
  console.log(JSON.stringify(result));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runCli().catch((err) => {
    console.error(err instanceof Error ? err.message : String(err));
    process.exit(1);
  });
}
