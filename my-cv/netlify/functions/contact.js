'use strict';

const {
  MAX_BODY_BYTES,
  processContactSubmission,
  netlifyJsonResponse
} = require('../../src/portfolioCore');

exports.handler = async (event = {}) => {
  if (event.httpMethod !== 'POST') {
    return netlifyJsonResponse(405, { error: 'Method not allowed' });
  }

  const rawBody = event.body
    ? event.isBase64Encoded
      ? Buffer.from(event.body, 'base64').toString('utf8')
      : String(event.body)
    : '';

  if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
    return netlifyJsonResponse(413, { error: 'Payload too large' });
  }

  let parsed;
  try {
    parsed = rawBody ? JSON.parse(rawBody) : {};
  } catch {
    return netlifyJsonResponse(400, { error: 'Invalid JSON payload' });
  }

  const contactLogFile = process.env.CONTACT_LOG_FILE || '/tmp/portfolio-contacts.jsonl';
  const result = processContactSubmission(parsed, { contactLogFile });
  if (result.statusCode === 201 && result.record) {
    console.info('contact_inquiry', JSON.stringify(result.record));
  }
  return netlifyJsonResponse(result.statusCode, result.body);
};
