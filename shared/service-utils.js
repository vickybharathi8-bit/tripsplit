const crypto = require('crypto');
const { publish } = require('./events');
const { asyncHandler, requireAuth, errorHandler } = require('./common');

function hashToken(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

module.exports = { hashToken, publish, asyncHandler, requireAuth, errorHandler };