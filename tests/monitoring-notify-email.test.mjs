import test from 'node:test';
import assert from 'node:assert/strict';
import net from 'node:net';
import {
  buildMimeMessage,
  formatAlertEmail,
  formatCohortFailureEmail,
  formatDailyHealthReportEmail,
  formatFeideFailureEmail,
  resolveEmailConfig,
  sendMonitoringEmail,
} from '../scripts/monitoring/notify-email.mjs';

function startMockSmtpServer({ authMechanism = 'PLAIN', failAuth = false } = {}) {
  const transcript = [];
  let receivedData = '';

  const server = net.createServer((socket) => {
    let buffer = '';
    let inData = false;
    let authLoginStep = 0;

    socket.write('220 mock-smtp.local ESMTP ready\r\n');

    socket.on('data', (chunk) => {
      buffer += chunk.toString('utf8');
      while (true) {
        if (inData) {
          const endIdx = buffer.indexOf('\r\n.\r\n');
          if (endIdx < 0) return;
          receivedData = buffer.slice(0, endIdx);
          buffer = buffer.slice(endIdx + 5);
          inData = false;
          socket.write('250 2.0.0 OK queued\r\n');
          continue;
        }
        const nl = buffer.indexOf('\r\n');
        if (nl < 0) return;
        const line = buffer.slice(0, nl);
        buffer = buffer.slice(nl + 2);
        transcript.push(line);

        if (authLoginStep === 1) {
          authLoginStep = 2;
          socket.write('334 UGFzc3dvcmQ6\r\n');
          continue;
        }
        if (authLoginStep === 2) {
          authLoginStep = 0;
          socket.write(failAuth ? '535 5.7.8 Authentication failed\r\n' : '235 2.7.0 Accepted\r\n');
          continue;
        }

        if (line.startsWith('EHLO')) {
          socket.write(`250-mock-smtp.local\r\n250 AUTH ${authMechanism}\r\n`);
        } else if (line.startsWith('AUTH PLAIN')) {
          socket.write(failAuth ? '535 5.7.8 Authentication failed\r\n' : '235 2.7.0 Accepted\r\n');
        } else if (line === 'AUTH LOGIN') {
          authLoginStep = 1;
          socket.write('334 VXNlcm5hbWU6\r\n');
        } else if (line.startsWith('MAIL FROM:')) {
          socket.write('250 2.1.0 OK\r\n');
        } else if (line.startsWith('RCPT TO:')) {
          socket.write('250 2.1.5 OK\r\n');
        } else if (line === 'DATA') {
          inData = true;
          socket.write('354 End data with <CR><LF>.<CR><LF>\r\n');
        } else if (line === 'QUIT') {
          socket.write('221 2.0.0 Bye\r\n');
          socket.end();
        } else {
          socket.write('500 Unknown command\r\n');
        }
      }
    });
  });

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      resolve({
        port: server.address().port,
        getTranscript: () => transcript,
        getReceivedData: () => receivedData,
        close: () => new Promise((done) => server.close(() => done())),
      });
    });
  });
}

test('resolveEmailConfig defaults to Gmail TLS 465 and strips App Password spaces', () => {
  const cfg = resolveEmailConfig({
    SMTP_USER: 'olevik91@gmail.com',
    SMTP_PASS: 'abcd efgh ijkl mnop',
  });
  assert.equal(cfg.configured, true);
  assert.equal(cfg.host, 'smtp.gmail.com');
  assert.equal(cfg.port, 465);
  assert.equal(cfg.secureMode, 'tls');
  assert.equal(cfg.pass, 'abcdefghijklmnop');
  assert.deepEqual(cfg.recipients, ['olevik91@gmail.com']);
});

test('resolveEmailConfig uses STARTTLS for port 587 and skips gracefully when unconfigured', () => {
  const unconfigured = resolveEmailConfig({});
  assert.equal(unconfigured.configured, false);
  assert.deepEqual(unconfigured.missing, ['SMTP_USER', 'SMTP_PASS']);

  const starttls = resolveEmailConfig({
    SMTP_HOST: 'smtp.domeneshop.no',
    SMTP_PORT: '587',
    SMTP_USER: 'varsel@spansk123.no',
    SMTP_PASS: 'secret pass with space',
    ALERT_EMAIL_TO: 'olevik91@gmail.com, drift@spansk123.no',
  });
  assert.equal(starttls.configured, true);
  assert.equal(starttls.secureMode, 'starttls');
  assert.equal(starttls.pass, 'secret pass with space');
  assert.deepEqual(starttls.recipients, ['olevik91@gmail.com', 'drift@spansk123.no']);
});

test('buildMimeMessage encodes UTF-8 Norwegian subject, strips U+00B7, and dot-stuffs lines', () => {
  const mime = buildMimeMessage({
    fromHeader: '=?UTF-8?B?U3BhbnNrIHDDpSAxLTItMw==?= <olevik91@gmail.com>',
    recipients: ['olevik91@gmail.com'],
    subject: 'Overvåking · feil på øving',
    text: 'Linje 1\n.Linje med punktum\nMed midtpunkt · her',
  });
  assert.match(mime, /Subject: =\?UTF-8\?B\?/);
  assert.equal(mime.includes('\u00B7'), false);
  // Decode plain-text base64 body and verify UTF-8 Norwegian text survived cleanly
  const b64Section = mime.split('Content-Type: text/plain; charset=utf-8\r\nContent-Transfer-Encoding: base64\r\n\r\n')[1].split('\r\n--')[0];
  const decoded = Buffer.from(b64Section.replace(/\r\n/g, ''), 'base64').toString('utf8');
  assert.match(decoded, /\.Linje med punktum/);
  assert.equal(decoded.includes('\u00B7'), false);
});

test('sendMonitoringEmail completes full SMTP handshake with AUTH PLAIN and AUTH LOGIN', async () => {
  for (const authMechanism of ['PLAIN', 'LOGIN']) {
    const mock = await startMockSmtpServer({ authMechanism });
    try {
      const result = await sendMonitoringEmail({
        subject: 'Spansk på 1-2-3 testvarsel',
        text: 'Hei fra overvåking uten lekkasje av SUPERHEMMELIG_123.',
        secrets: ['SUPERHEMMELIG_123'],
        env: {
          SMTP_HOST: '127.0.0.1',
          SMTP_PORT: String(mock.port),
          SMTP_ALLOW_INSECURE_LOOPBACK: 'true',
          SMTP_USER: 'olevik91@gmail.com',
          SMTP_PASS: 'apppassord987654',
        },
      });
      assert.equal(result.sent, true);
      const transcript = mock.getTranscript();
      assert.ok(transcript.some((line) => line.startsWith(`AUTH ${authMechanism}`)));
      assert.ok(transcript.includes('MAIL FROM:<olevik91@gmail.com>'));
      assert.ok(transcript.includes('RCPT TO:<olevik91@gmail.com>'));
      assert.equal(mock.getReceivedData().includes('SUPERHEMMELIG_123'), false);
    } finally {
      await mock.close();
    }
  }
});

test('sendMonitoringEmail redacts SMTP password on authentication failure', async () => {
  const mock = await startMockSmtpServer({ authMechanism: 'PLAIN', failAuth: true });
  try {
    await assert.rejects(
      () =>
        sendMonitoringEmail({
          subject: 'Test',
          text: 'Body',
          env: {
            SMTP_HOST: '127.0.0.1',
            SMTP_PORT: String(mock.port),
            SMTP_ALLOW_INSECURE_LOOPBACK: 'true',
            SMTP_USER: 'olevik91@gmail.com',
            SMTP_PASS: 'TOPSECRET_GMAIL_PASS',
          },
        }),
      (err) => {
        assert.match(err.message, /SMTP-feil/);
        assert.equal(err.message.includes('TOPSECRET_GMAIL_PASS'), false);
        return true;
      },
    );
  } finally {
    await mock.close();
  }
});

test('email formatters never emit middle dots and classify OK/ADVARSEL/FEIL accurately', () => {
  const okReport = formatDailyHealthReportEmail({
    dateIso: '2026-12-09',
    checks: [{ label: 'Oppetid', value: 'OK', level: 'ok' }],
  });
  assert.match(okReport.subject, /\[Spansk123 OK\]/);
  assert.equal(okReport.html.includes('\u00B7'), false);

  const warnReport = formatDailyHealthReportEmail({
    dateIso: '2026-12-09',
    checks: [{ label: 'Oppetid', value: 'OK', level: 'ok' }],
    warnings: ['Feide leksebank har bare 3 forsøk igjen'],
  });
  assert.match(warnReport.subject, /\[Spansk123 ADVARSEL\]/);

  const failCohort = formatCohortFailureEmail({
    target: 'https://www.spansk123.no',
    journal: {
      date: '2026-12-09',
      personas: [{ id: 'mobil-kaos', viewportLabel: 'mobile', ok: false, error: 'overflow · feil' }],
    },
  });
  assert.match(failCohort.subject, /\[Spansk123 FEIL\]/);
  assert.equal(failCohort.text.includes('\u00B7'), false);

  const failFeide = formatFeideFailureEmail({
    target: 'https://app.spansk123.no',
    journal: { date: '2026-12-09', phaseReached: 'login', error: 'Feide login failed' },
  });
  assert.match(failFeide.subject, /Levende Feide-elev feilet/);

  const alert = formatAlertEmail({
    title: 'Puls feilet',
    summary: 'Token abcdef123456 lekket ikke',
    secrets: ['abcdef123456'],
  });
  assert.equal(alert.text.includes('abcdef123456'), false);
  assert.match(alert.text, /\[REDACTED\]/);
});
