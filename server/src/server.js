import http from 'http';
import app from './app.js';
import { env } from './config/env.js';
import { seedDatabase } from './database/seed.js';
import { initSocket } from './realtime/socket.js';

async function start() {
  try {
    await seedDatabase();
  } catch (err) {
    console.error('Database seed warning (check DATABASE_URL in server/.env):', err.message);
  }

  const httpServer = http.createServer(app);
  initSocket(httpServer);

  httpServer.listen(env.port, () => {
    console.log(`Server + Socket.IO running on http://localhost:${env.port}`);
  });
}

start();
