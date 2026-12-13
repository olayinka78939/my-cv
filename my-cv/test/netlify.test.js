'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const cvHandler = require('../netlify/functions/cv');
const healthzHandler = require('../netlify/functions/healthz');
const contactHandler = require('../netlify/functions/contact');
const downloadCvHandler = require('../netlify/functions/download-cv');

test('netlify functions serve cv, healthz, download-cv, and contact endpoints', async (t) => {
  const tempLog = path.join('/tmp', `netlify-contact-test-${Date.now()}.jsonl`);
  const prevLogFile = process.env.CONTACT_LOG_FILE;
  process.env.CONTACT_LOG_FILE = tempLog;

  t.after(() => {
    if (prevLogFile === undefined) {
      delete process.env.CONTACT_LOG_FILE;
    } else {
      process.env.CONTACT_LOG_FILE = prevLogFile;
    }
    if (fs.existsSync(tempLog)) fs.unlinkSync(tempLog);
  });

  const health = await healthzHandler.handler({ httpMethod: 'GET' });
  assert.equal(health.statusCode, 200);
  const healthJson = JSON.parse(health.body);
  assert.equal(healthJson.status, 'ok');
  assert.equal(health.headers['X-Content-Type-Options'], 'nosniff');

  const cv = await cvHandler.handler({ httpMethod: 'GET' });
  assert.equal(cv.statusCode, 200);
  const cvJson = JSON.parse(cv.body);
  assert.equal(cvJson.profile.name, 'Olayinka Hazeez');
  assert.equal(cvJson.profile.phone, undefined);

  const download = await downloadCvHandler.handler({ httpMethod: 'GET' });
  assert.equal(download.statusCode, 200);
  assert.equal(download.isBase64Encoded, true);
  assert.match(download.headers['Content-Disposition'], /Olayinka_Hazeez_DevOps_CV\.docx/);
  const decoded = Buffer.from(download.body, 'base64');
  assert.ok(decoded.length > 10000);

  const methodNotAllowed = await contactHandler.handler({ httpMethod: 'GET' });
  assert.equal(methodNotAllowed.statusCode, 405);

  const invalidJson = await contactHandler.handler({ httpMethod: 'POST', body: '{bad' });
  assert.equal(invalidJson.statusCode, 400);

  const invalidContact = await contactHandler.handler({
    httpMethod: 'POST',
    body: JSON.stringify({ name: 'A', email: 'bad', message: 'short' })
  });
  assert.equal(invalidContact.statusCode, 400);

  const validContact = await contactHandler.handler({
    httpMethod: 'POST',
    body: JSON.stringify({
      name: 'Recruiter Test',
      email: 'recruiter@example.co.uk',
      subject: 'Senior DevOps Role',
      message: 'Interested in discussing a Senior Platform Engineer opportunity.'
    })
  });
  assert.equal(validContact.statusCode, 201);
  const contactJson = JSON.parse(validContact.body);
  assert.equal(contactJson.status, 'received');
});
