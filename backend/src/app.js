import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

import config from './config/env.js';
import authRoutes from './routes/authRoutes.js';
import winsRoutes from './routes/winsRoutes.js';
import goalsRoutes from './routes/goalsRoutes.js';
import errorHandler from './middleware/errorHandler.js';
import { apiLimiter } from './middleware/rateLimiter.js';

const app = express();

// ─── Global middleware ─────────────────────────────────────────────────────────

// CORS
app.use(
  cors({
    origin: config.corsOrigin,
    credentials: true,
  })
);

// Body parser
app.use(express.json());

// HTTP request logger (dev only)
if (config.nodeEnv === 'development') {
  app.use(morgan('dev'));
}

// General rate limiter for all API routes
app.use('/api', apiLimiter);

// ─── Routes ────────────────────────────────────────────────────────────────────

app.use('/api/auth', authRoutes);
app.use('/api/wins', winsRoutes);
app.use('/api/goals', goalsRoutes);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ success: true, data: { status: 'ok', timestamp: new Date() } });
});

// ─── Error handling (must be last) ─────────────────────────────────────────────

app.use(errorHandler);

export default app;
