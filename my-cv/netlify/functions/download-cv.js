'use strict';

const fs = require('node:fs');
const { cvData } = require('../../src/data/cvData');
const {
  MIME_TYPES,
  SECURITY_HEADERS,
  resolveCvFilePath,
  netlifyJsonResponse
} = require('../../src/portfolioCore');

exports.handler = async (event = {}) => {
  if (event.httpMethod && event.httpMethod !== 'GET') {
    return netlifyJsonResponse(405, { error: 'Method not allowed' });
  }

  const cvFilePath = resolveCvFilePath();
  if (!fs.existsSync(cvFilePath)) {
    return netlifyJsonResponse(404, { error: 'CV document not found.' });
  }

  const fileBuffer = fs.readFileSync(cvFilePath);
  return {
    statusCode: 200,
    isBase64Encoded: true,
    headers: {
      ...SECURITY_HEADERS,
      'Content-Type': MIME_TYPES['.docx'],
      'Content-Disposition': `attachment; filename="${cvData.profile.cvDownloadFilename}"`,
      'Cache-Control': 'public, max-age=3600'
    },
    body: fileBuffer.toString('base64')
  };
};
