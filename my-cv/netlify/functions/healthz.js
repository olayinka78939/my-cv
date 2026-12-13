'use strict';

const { getHealthPayload, netlifyJsonResponse } = require('../../src/portfolioCore');

const startedAt = Date.now();

exports.handler = async (event = {}) => {
  if (event.httpMethod && event.httpMethod !== 'GET') {
    return netlifyJsonResponse(405, { error: 'Method not allowed' });
  }
  return netlifyJsonResponse(200, getHealthPayload(startedAt));
};
