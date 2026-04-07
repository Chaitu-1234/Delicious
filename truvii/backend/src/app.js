const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const routes = require('./routes');

function createApp(io) {
  const app = express();
  app.use((req, _res, next) => {
    req.io = io;
    next();
  });
  app.use(cors());
  app.use(helmet());
  app.use(morgan('dev'));
  app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 300 }));
  app.use(express.json({ limit: '1mb' }));
  app.get('/health', (_req, res) => res.json({ ok: true }));
  app.use('/api/v1', routes);
  return app;
}

module.exports = { createApp };
