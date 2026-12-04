const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:8100' }));
app.get('/health', (req,res) => res.json({ status:'ok', service:'gateway' }));

const routes = [
  ['/api/auth', 'http://identity-service:5101', false],
  ['/api/trips', 'http://trip-service:5102', true],
  ['/api/planning', 'http://planning-service:5103', true],
  ['/api/finance', 'http://finance-service:5104', true],
  ['/api/contributions', 'http://contribution-service:5105', true],
  ['/api/notifications', 'http://notification-service:5106', true],
  ['/api/polls', 'http://poll-service:5107', true]
];

for (const [path, target, protectedRoute] of routes) {
  app.use(path, (req,res,next) => {
    if (!protectedRoute || (path === '/api/trips' && req.path.startsWith('/public/')) || (path === '/api/contributions' && req.method === 'GET' && req.path.startsWith('/uploads/'))) return next();
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : '';
    try {
      if (!token) throw new Error('Missing token');
      req.user = jwt.verify(token, process.env.JWT_SECRET);
      req.headers['x-user-id'] = req.user.id;
      req.headers['x-user-email'] = req.user.email;
      next();
    } catch {
      res.status(401).json({ error: 'Valid bearer token required' });
    }
  }, createProxyMiddleware({
    target, changeOrigin:true, xfwd:true,
    on: { proxyReq: (proxyReq, req) => {
      if (req.user) {
        proxyReq.setHeader('x-user-id', req.user.id);
        proxyReq.setHeader('x-user-email', req.user.email);
      }
    }},
    pathRewrite: (path) => path
  }));
}

app.use((req,res) => res.status(404).json({ error:'Gateway route not found' }));
app.listen(process.env.PORT || 5100, '0.0.0.0', () => console.log('Gateway listening on 5100'));
