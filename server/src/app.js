import express from 'express';
import path from 'path';
import { corsMiddleware } from './config/cors.js';
import { errorHandler } from './common/errors/AppError.js';
import authRoutes from './modules/auth/routes/authRoutes.js';
import consultationRoutes from './modules/consultations/routes/consultationRoutes.js';
import demoRequestRoutes from './modules/demo-requests/routes/demoRequestRoutes.js';
import contentRoutes from './modules/content/routes/contentRoutes.js';

const app = express();

app.use(corsMiddleware);
app.use(express.json({ limit: '10mb' }));
app.use('/uploads', express.static(path.resolve('uploads')));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api', consultationRoutes);
app.use('/api', demoRequestRoutes);
app.use('/api', contentRoutes);
app.use(errorHandler);

export default app;
