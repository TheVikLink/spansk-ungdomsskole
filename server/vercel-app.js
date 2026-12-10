import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  HOME_MARKDOWN,
  attachAgentReadinessRoutes,
  prefersMarkdown,
  renderNotFoundMarkdown,
} from './agent-readiness.js';
import { createUndervisningRouter } from './undervisning-access.js';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const PUBLIC_HTML_CSP = "default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; media-src 'self' blob:; connect-src 'self'; manifest-src 'self'; worker-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'; object-src 'none'";
const STATIC_MODULE_CSP = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; media-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; object-src 'none'";
const INFO_PAGE_CSP = "default-src 'none'; style-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; object-src 'none'";
const FAVICON_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192"><rect width="192" height="192" rx="36" fill="#dc2626"/><text x="96" y="122" text-anchor="middle" font-size="96">🇪🇸</text></svg>';
const FAVICON_LINK = '<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 192 192\'%3E%3Crect width=\'192\' height=\'192\' rx=\'36\' fill=\'%23dc2626\'/%3E%3Ctext x=\'96\' y=\'122\' text-anchor=\'middle\' font-size=\'96\'%3E%F0%9F%87%AA%F0%9F%87%B8%3C/text%3E%3C/svg%3E">';
const ALLOWED_EXAM_TRACKS = new Set(['10-trinn', 'vgs-1', 'vgs-2', 'vgs-3', 'tider']);

const NOT_FOUND_HTML = `<!doctype html>
<html lang="nb">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#dc2626">
  ${FAVICON_LINK}
  <title>Fant ikke siden | Spansk på 1-2-3</title>
  <link rel="stylesheet" href="/undervisning/time.css">
</head>
<body>
  <main>
    <nav>
      <a href="/">Til øvingsappen</a>
      <a href="/laerer/">For lærere</a>
      <a href="/undervisning/">Undervisningstimer</a>
      <a href="https://www.spanskeksamen.no/">Spanskeksamen.no</a>
    </nav>
    <header>
      <h1>Fant ikke siden (404)</h1>
      <p>Adressen du åpnet finnes ikke på Spansk på 1-2-3.</p>
    </header>
    <section class="package-hero">
      <p>Gå videre til en av hovedsidene:</p>
      <div class="package-actions">
        <a class="btn-primary" href="/">Åpne øvingsappen</a>
        <a class="btn-secondary" href="/laerer/">For lærere</a>
        <a class="btn-secondary" href="/undervisning/">Se undervisningstimer</a>
        <a class="btn-secondary" href="https://www.spanskeksamen.no/">Spanskeksamen.no</a>
      </div>
    </section>
    <footer class="portal-footer">
      <a href="/about">Om oss</a> |
      <a href="/contact">Kontakt</a> |
      <a href="/privacy">Personvern</a> |
      <a href="/llms.txt">llms.txt</a> |
      <a href="/sitemap.xml">sitemap.xml</a>
    </footer>
  </main>
</body>
</html>`;

export function createPublicApp() {
  const app = express();
  app.disable('x-powered-by');

  app.get(['/', '/index.html'], (req, res) => {
    res.vary('Accept');
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'same-origin');
    if (prefersMarkdown(req)) {
      return res.status(200).type('text/markdown; charset=utf-8').send(HOME_MARKDOWN);
    }
    res.setHeader('Content-Security-Policy', PUBLIC_HTML_CSP);
    return res.sendFile(path.join(projectRoot, 'index.html'));
  });

  app.get('/manifest.webmanifest', (_req, res) => {
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    return res.sendFile(path.join(projectRoot, 'manifest.webmanifest'));
  });

  app.get('/sw.js', (_req, res) => {
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    return res.type('application/javascript').sendFile(path.join(projectRoot, 'sw.js'));
  });

  app.get('/dist/tailwind.css', (_req, res) => {
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    return res.sendFile(path.join(projectRoot, 'dist/tailwind.css'));
  });

  app.get('/favicon.ico', (_req, res) => {
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.type('image/svg+xml').send(FAVICON_SVG);
  });

  attachAgentReadinessRoutes(app, { infoCsp: INFO_PAGE_CSP });

  app.get('/docs/kultur/:packId/:page', (req, res) => {
    const packId = req.params.packId;
    const page = req.params.page;
    if (!/^[a-z0-9-]+$/u.test(packId) || (page !== 'index.html' && page !== 'laerer.html')) {
      return res.status(404).end();
    }
    const targetFile = page === 'laerer.html' ? 'index.html' : 'elev.html';
    return res.redirect(302, `/undervisning/${encodeURIComponent(packId)}/${targetFile}`);
  });

  app.get(['/school', '/school/', '/school.html', '/skole', '/skole/', '/for-laerere', '/for-laerere/'], (_req, res) => {
    res.setHeader('Cache-Control', 'public, max-age=3600');
    return res.redirect(301, '/laerer/');
  });

  app.get(['/besoksstatistikk', '/besoksstatistikk/'], (_req, res) => {
    res.setHeader('Cache-Control', 'public, max-age=3600');
    return res.redirect(301, '/besoksstatistikk.html');
  });

  app.get(['/personvern', '/personvern/', '/personvern.html'], (_req, res) => {
    res.setHeader('Cache-Control', 'public, max-age=3600');
    return res.redirect(301, '/privacy');
  });

  app.get(['/eksamen', '/eksamen/', '/eksamen/index.html'], (req, res) => {
    res.setHeader('Cache-Control', 'public, max-age=3600');
    const rawTrack = typeof req.query?.spor === 'string' ? req.query.spor.trim() : '';
    const suffix = ALLOWED_EXAM_TRACKS.has(rawTrack) ? `?spor=${encodeURIComponent(rawTrack)}` : '';
    return res.redirect(301, `https://www.spanskeksamen.no/${suffix}`);
  });

  for (const slug of ['fsp6219', 'fsp6222', 'psp5830', 'verbboyer']) {
    app.get([`/${slug}`, `/${slug}/`, `/${slug}.html`], (_req, res) => {
      res.setHeader('Cache-Control', 'public, max-age=3600');
      return res.redirect(301, `https://www.spanskeksamen.no/${slug}`);
    });
  }

  app.get('/besoksstatistikk.html', (_req, res) => {
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('X-Frame-Options', 'DENY');
    return res.sendFile(path.join(projectRoot, 'src', 'visitor-analytics-privacy.html'), (error) => {
      if (error && !res.headersSent) res.status(404).end();
    });
  });

  app.get('/googleda8e06f12dba466d.html', (_req, res) => {
    return res.sendFile(path.join(projectRoot, 'googleda8e06f12dba466d.html'), (error) => {
      if (error && !res.headersSent) res.status(404).end();
    });
  });

  app.use('/audio', express.static(path.join(projectRoot, 'audio'), { fallthrough: true, immutable: true, maxAge: '1d' }));
  app.use('/audio', (_req, res) => res.status(404).end());

  app.use('/laerer', (_req, res, next) => {
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'same-origin');
    res.setHeader('Content-Security-Policy', STATIC_MODULE_CSP);
    next();
  }, express.static(path.join(projectRoot, 'laerer'), { fallthrough: true }));
  app.use('/laerer', (_req, res) => res.status(404).end());

  app.use(createUndervisningRouter({
    getSecret: () => process.env.LICENSE_SIGNING_SECRET || process.env.SESSION_SECRET || '',
    cookieSecure: process.env.NODE_ENV === 'production',
    enforcePaywall: process.env.UNDERVISNING_PAYWALL !== 'false',
  }));

  app.use((req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'same-origin');
    res.setHeader('X-Frame-Options', 'DENY');
    res.vary('Accept');
    if ((req.method === 'GET' || req.method === 'HEAD') && prefersMarkdown(req)) {
      return res.status(404).type('text/markdown; charset=utf-8').send(renderNotFoundMarkdown(req.path));
    }
    res.setHeader('Content-Security-Policy', INFO_PAGE_CSP);
    if (req.method === 'GET' && req.accepts(['html', 'json']) === 'html') {
      return res.status(404).type('html').send(NOT_FOUND_HTML);
    }
    return res.status(404).json({ error: 'Fant ikke siden.' });
  });

  return app;
}

export default createPublicApp();
