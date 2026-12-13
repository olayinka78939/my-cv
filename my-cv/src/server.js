'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { cvData } = require('./data/cvData');
const {
  MAX_BODY_BYTES,
  MIME_TYPES,
  applySecurityHeaders,
  getHealthPayload,
  processContactSubmission,
  resolveCvFilePath
} = require('./portfolioCore');

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(Object.assign(new Error('Payload too large'), { statusCode: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(Object.assign(new Error('Invalid JSON payload'), { statusCode: 400 }));
      }
    });
    req.on('error', (err) => reject(err));
  });
}

function createServer(options = {}) {
  const rootDir = options.rootDir || path.resolve(__dirname, '..');
  const publicDir = path.join(rootDir, 'public');
  const cvFilePath = options.cvFilePath || resolveCvFilePath(path.join(rootDir, cvData.profile.cvDownloadFilename));
  const contactLogFile = options.contactLogFile ?? process.env.CONTACT_LOG_FILE ?? '/tmp/portfolio-contacts.jsonl';
  const submissions = [];
  const startedAt = Date.now();

  const server = http.createServer(async (req, res) => {
    applySecurityHeaders(res);

    const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const pathname = decodeURIComponent(reqUrl.pathname);

    if (req.method === 'GET' && pathname === '/healthz') {
      return sendJson(res, 200, getHealthPayload(startedAt));
    }

    if (req.method === 'GET' && pathname === '/api/cv') {
      return sendJson(res, 200, cvData);
    }

    if (req.method === 'POST' && pathname === '/api/contact') {
      try {
        const body = await readJsonBody(req);
        const result = processContactSubmission(body, { submissions, contactLogFile });
        return sendJson(res, result.statusCode, result.body);
      } catch (err) {
        const status = err.statusCode || 500;
        return sendJson(res, status, { error: err.message || 'Unable to process request.' });
      }
    }

    if (req.method === 'GET' && pathname === '/download/cv') {
      if (!fs.existsSync(cvFilePath)) {
        return sendJson(res, 404, { error: 'CV document not found.' });
      }
      const stat = fs.statSync(cvFilePath);
      res.writeHead(200, {
        'Content-Type': MIME_TYPES['.docx'],
        'Content-Length': stat.size,
        'Content-Disposition': `attachment; filename="${cvData.profile.cvDownloadFilename}"`,
        'Cache-Control': 'public, max-age=3600'
      });
      return fs.createReadStream(cvFilePath).pipe(res);
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return sendJson(res, 405, { error: 'Method not allowed' });
    }

    const relativePath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    const resolvedPath = path.resolve(publicDir, relativePath);

    if (!resolvedPath.startsWith(publicDir + path.sep) && resolvedPath !== publicDir) {
      return sendJson(res, 403, { error: 'Forbidden' });
    }

    let targetPath = resolvedPath;
    if (!fs.existsSync(targetPath) || fs.statSync(targetPath).isDirectory()) {
      targetPath = path.join(publicDir, 'index.html');
    }

    const ext = path.extname(targetPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const stat = fs.statSync(targetPath);

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': stat.size,
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=86400'
    });

    if (req.method === 'HEAD') {
      return res.end();
    }
    return fs.createReadStream(targetPath).pipe(res);
  });

  return server;
}

if (require.main === module) {
  const port = Number(process.env.PORT || 8080);
  const host = process.env.HOST || '0.0.0.0';
  const server = createServer();
  server.listen(port, host, () => {
    console.log(`Olayinka Hazeez CV Portfolio listening on http://${host}:${port}`);
  });

  const shutdown = () => {
    server.close(() => process.exit(0));
  };
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

module.exports = { createServer };
