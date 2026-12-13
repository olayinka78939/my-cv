'use strict';

const { cvData } = require('../../src/data/cvData');
const { netlifyJsonResponse } = require('../../src/portfolioCore');

exports.handler = async (event = {}) => {
  if (event.httpMethod && event.httpMethod !== 'GET') {
    return netlifyJsonResponse(405, { error: 'Method not allowed' });
  }
  return netlifyJsonResponse(200, cvData);
};
