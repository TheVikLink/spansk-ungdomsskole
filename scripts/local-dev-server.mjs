import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createLicenseHandler } from '../api/license.js';
import { createUndervisningHandler } from '../api/undervisning.js';

const DEFAULT_ROOT = fileURLToPath(new URL('../', import.meta.url));

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.ico': 'image/svg+xml',
};

async function nodeReqToWebRequest(req, origin) {
  const method = (req.method || 'GET').toUpperCase();
  const headers = new Headers();
  for (const [k, v] of Object.entries(req.headers)) {
    if (Array.isArray(v)) {
      for (const item of v) headers.append(k, item);
    } else if (v !== undefined) {
      headers.set(k, v);
    }
  }
  let body = undefined;
  if (method !== 'GET' && method !== 'HEAD') {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    body = Buffer.concat(chunks);
  }
  return new Request(`${origin}${req.url || '/'}`, { method, headers, body });
}

async function sendWebResponse(webRes, res) {
  const headerObj = {};
  const setCookies = [];
  webRes.headers.forEach((value, key) => {
    if (key.toLowerCase() === 'set-cookie') {
      setCookies.push(value);
    } else {
      headerObj[key] = value;
    }
  });
  if (setCookies.length) headerObj['set-cookie'] = setCookies;
  res.writeHead(webRes.status, headerObj);
  if (webRes.body) {
    const buf = Buffer.from(await webRes.arrayBuffer());
    res.end(buf);
  } else {
    res.end();
  }
}

export function createLocalDevServer({
  rootDir = DEFAULT_ROOT,
  getSecret = () => process.env.LICENSE_SIGNING_SECRET || process.env.SESSION_SECRET || '',
  cookieSecure = false,
  enforcePaywall = process.env.UNDERVISNING_PAYWALL !== 'false',
  extraHeaders = {},
} = {}) {
  const root = path.resolve(rootDir);
  const handleLicense = createLicenseHandler({ projectRoot: root, getSecret, cookieSecure, enforcePaywall });
  const handleUndervisning = createUndervisningHandler({ projectRoot: root, getSecret, cookieSecure, enforcePaywall });

  return http.createServer(async (req, res) => {
    try {
      const origin = `http://${req.headers.host || '127.0.0.1'}`;
      const url = new URL(req.url || '/', origin);
      const pathname = url.pathname;

      if (pathname.startsWith('/api/license')) {
        const webReq = await nodeReqToWebRequest(req, origin);
        return await sendWebResponse(await handleLicense(webReq), res);
      }

      if (pathname === '/undervisning' || pathname.startsWith('/undervisning/')) {
        const webReq = await nodeReqToWebRequest(req, origin);
        return await sendWebResponse(await handleUndervisning(webReq), res);
      }

      // Serve static files from root for local dev and Playwright tests
      let relPath = decodeURIComponent(pathname).replace(/^\/+/u, '');
      if (!relPath || relPath.endsWith('/')) relPath += 'index.html';
      const resolved = path.resolve(root, relPath);
      if (!resolved.startsWith(root + path.sep) && resolved !== root) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }

      let filePath = resolved;
      try {
        const info = await stat(filePath);
        if (info.isDirectory()) filePath = path.join(filePath, 'index.html');
      } catch {
        try {
          const htmlCandidate = `${filePath}.html`;
          const htmlInfo = await stat(htmlCandidate);
          if (htmlInfo.isFile()) {
            filePath = htmlCandidate;
          } else {
            throw new Error('not a file');
          }
        } catch {
          res.writeHead(404);
          res.end('Not found');
          return;
        }
      }

      const body = await readFile(filePath);
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
        'Cache-Control': 'no-cache',
        ...extraHeaders,
      });
      res.end(body);
    } catch (error) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end(error?.message || 'Internal server error');
    }
  });
}

export async function startLocalDevServer(options = {}) {
  const { port = 0, host = '127.0.0.1', ...serverOptions } = options;
  const server = createLocalDevServer(serverOptions);
  await new Promise((resolve) => server.listen(port, host, resolve));
  const addr = server.address();
  const origin = `http://${host}:${addr.port}`;
  return {
    server,
    origin,
    port: addr.port,
    close: () => new Promise((resolve, reject) => {
      server.closeAllConnections?.();
      server.close((err) => (err ? reject(err) : resolve()));
    }),
  };
}
