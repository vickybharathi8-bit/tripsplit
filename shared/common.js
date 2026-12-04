const crypto = require('crypto');

function hashToken(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

function requireAuth(req, res, next) {
  if (!req.user?.id) return res.status(401).json({ error: 'Authentication required' });
  next();
}

function asyncHandler(fn) {
  return (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
}

function errorHandler(err, req, res, next) {
  console.error(`[${process.env.SERVICE_NAME || 'service'}]`, err.message);
  res.status(500).json({ error: 'Internal server error' });
}

module.exports = { hashToken, requireAuth, asyncHandler, errorHandler };
