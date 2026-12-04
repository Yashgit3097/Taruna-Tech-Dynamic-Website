import app from './app.js';
import { env } from './config/env.js';
import { seedDatabase } from './database/seed.js';

async function start() {
  try {
    await seedDatabase();
  } catch (err) {
    console.error('Database seed warning (check DATABASE_URL in server/.env):', err.message);
  }

  app.listen(env.port, () => {
    console.log(`Server running on http://localhost:${env.port}`);
  });
}

start();
