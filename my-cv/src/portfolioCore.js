'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { cvData } = require('./data/cvData');

const MAX_BODY_BYTES = 16 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
};

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy':
    "default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self'; img-src 'self' data:; font-src 'self' data:; connect-src 'self'"
};

function applySecurityHeaders(res) {
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
    res.setHeader(key, value);
  }
}

function sanitizeText(value, maxLen) {
  return typeof value === 'string' ? value.trim().slice(0, maxLen) : '';
}

function getHealthPayload(startedAt = Date.now()) {
  return {
    status: 'ok',
    service: 'olayinka-cv-portfolio',
    uptimeSeconds: Math.floor((Date.now() - startedAt) / 1000),
    timestamp: new Date().toISOString()
  };
}

function processContactSubmission(body, options = {}) {
  const name = sanitizeText(body && body.name, 120);
  const email = sanitizeText(body && body.email, 160);
  const subject = sanitizeText(body && body.subject, 160) || 'Portfolio Inquiry';
  const message = sanitizeText(body && body.message, 2500);

  if (!name || name.length < 2) {
    return { statusCode: 400, body: { error: 'Please provide your name (at least 2 characters).' } };
  }
  if (!EMAIL_RE.test(email)) {
    return { statusCode: 400, body: { error: 'Please provide a valid email address.' } };
  }
  if (!message || message.length < 10) {
    return { statusCode: 400, body: { error: 'Please enter a message of at least 10 characters.' } };
  }

  const record = {
    id: crypto.randomUUID(),
    name,
    email,
    subject,
    message,
    receivedAt: new Date().toISOString()
  };

  if (Array.isArray(options.submissions)) {
    options.submissions.unshift(record);
    if (options.submissions.length > 50) {
      options.submissions.pop();
    }
  }

  if (options.contactLogFile) {
    fs.appendFile(options.contactLogFile, `${JSON.stringify(record)}\n`, () => {});
  }

  return {
    statusCode: 201,
    record,
    body: {
      status: 'received',
      id: record.id,
      receivedAt: record.receivedAt,
      message: `Thank you, ${name}. Your inquiry has been logged for ${cvData.profile.name}.`
    }
  };
}

function resolveCvFilePath(customPath) {
  if (customPath) return customPath;
  const filename = cvData.profile.cvDownloadFilename;
  const candidates = [
    path.join(process.cwd(), filename),
    path.resolve(__dirname, '..', filename)
  ];
  return candidates.find((candidate) => fs.existsSync(candidate)) || candidates[1];
}

function netlifyJsonResponse(statusCode, payload) {
  return {
    statusCode,
    headers: {
      ...SECURITY_HEADERS,
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    },
    body: JSON.stringify(payload)
  };
}

module.exports = {
  MAX_BODY_BYTES,
  MIME_TYPES,
  SECURITY_HEADERS,
  applySecurityHeaders,
  getHealthPayload,
  processContactSubmission,
  resolveCvFilePath,
  netlifyJsonResponse
};
