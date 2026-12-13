'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { createServer } = require('../src/server');

function request(port, method, urlPath, body) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null;
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port,
        path: urlPath,
        method,
        headers: payload
          ? {
              'Content-Type': 'application/json',
              'Content-Length': Buffer.byteLength(payload)
            }
          : {}
      },
      (res) => {
        const chunks = [];
        res.on('data', (c) => chunks.push(c));
        res.on('end', () => {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body: Buffer.concat(chunks)
          });
        });
      }
    );
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

test('portfolio server serves health, CV API, UI, download, and contact endpoints', async (t) => {
  const tempLog = path.join('/tmp', `portfolio-test-${Date.now()}.jsonl`);
  const server = createServer({ contactLogFile: tempLog });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  t.after(() => {
    server.close();
    if (fs.existsSync(tempLog)) fs.unlinkSync(tempLog);
  });

  const health = await request(port, 'GET', '/healthz');
  assert.equal(health.status, 200);
  const healthJson = JSON.parse(health.body.toString('utf8'));
  assert.equal(healthJson.status, 'ok');
  assert.equal(health.headers['x-content-type-options'], 'nosniff');

  const home = await request(port, 'GET', '/');
  assert.equal(home.status, 200);
  assert.match(home.headers['content-type'], /text\/html/);
  assert.match(home.body.toString('utf8'), /Olayinka Hazeez/);

  const cv = await request(port, 'GET', '/api/cv');
  assert.equal(cv.status, 200);
  const cvJson = JSON.parse(cv.body.toString('utf8'));
  assert.equal(cvJson.profile.name, 'Olayinka Hazeez');
  assert.equal(cvJson.competencies.length, 7);
  assert.equal(cvJson.timeline.length, 4);
  assert.equal(cvJson.timeline.some((item) => item.category === 'certification'), false);

  const download = await request(port, 'GET', '/download/cv');
  assert.equal(download.status, 200);
  assert.match(download.headers['content-disposition'], /Olayinka_Hazeez_DevOps_CV\.docx/);
  assert.ok(download.body.length > 10000);

  const invalidContact = await request(port, 'POST', '/api/contact', {
    name: 'A',
    email: 'invalid',
    message: 'short'
  });
  assert.equal(invalidContact.status, 400);

  const validContact = await request(port, 'POST', '/api/contact', {
    name: 'Recruiter Test',
    email: 'recruiter@example.co.uk',
    subject: 'Senior DevOps Role',
    message: 'Interested in discussing a Senior Platform Engineer opportunity.'
  });
  assert.equal(validContact.status, 201);
  const contactJson = JSON.parse(validContact.body.toString('utf8'));
  assert.equal(contactJson.status, 'received');

  const traversal = await request(port, 'GET', '/..%2fpackage.json');
  assert.equal(traversal.status, 403);
});
