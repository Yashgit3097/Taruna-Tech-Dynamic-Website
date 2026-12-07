import express from 'express';
import path from 'path';
import { corsMiddleware } from './config/cors.js';
import { errorHandler } from './common/errors/AppError.js';
import { realtimeSyncMiddleware } from './realtime/socket.js';
import authRoutes from './modules/auth/routes/authRoutes.js';
import brandRoutes from './modules/brand/routes/brandRoutes.js';
import homeRoutes from './modules/home/routes/homeRoutes.js';
import aboutRoutes from './modules/about/routes/aboutRoutes.js';
import servicesRoutes from './modules/services/routes/servicesRoutes.js';
import productsRoutes from './modules/products/routes/productsRoutes.js';
import educationRoutes from './modules/education/routes/educationRoutes.js';
import contactRoutes from './modules/contact/routes/contactRoutes.js';
import consultationRoutes from './modules/consultations/routes/consultationRoutes.js';
import demoRequestRoutes from './modules/demo-requests/routes/demoRequestRoutes.js';
import mediaRoutes from './modules/media/routes/mediaRoutes.js';
import blogRoutes from './modules/blog/routes/blogRoutes.js';
import projectsRoutes from './modules/projects/routes/projectsRoutes.js';
import globalRoutes from './modules/global/routes/globalRoutes.js';

const app = express();

app.use(corsMiddleware);
app.use(express.json({ limit: '10mb' }));
app.use(realtimeSyncMiddleware);
app.use('/uploads', express.static(path.resolve('uploads')));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api', brandRoutes);
app.use('/api', homeRoutes);
app.use('/api', aboutRoutes);
app.use('/api', servicesRoutes);
app.use('/api', productsRoutes);
app.use('/api', educationRoutes);
app.use('/api', contactRoutes);
app.use('/api', consultationRoutes);
app.use('/api', demoRequestRoutes);
app.use('/api', mediaRoutes);
app.use('/api', blogRoutes);
app.use('/api', projectsRoutes);
app.use('/api', globalRoutes);
app.use(errorHandler);

export default app;
