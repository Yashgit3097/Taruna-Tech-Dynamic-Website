import 'dotenv/config';
import pg from 'pg';

const { Client } = pg;

async function resetDatabase() {
  const dbUrl = new URL(process.env.DATABASE_URL);
  const dbName = dbUrl.pathname.replace(/^\//, '');
  dbUrl.pathname = '/postgres';

  const client = new Client({ connectionString: dbUrl.toString() });
  await client.connect();
  await client.query(
    'SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname = $1 AND pid != pg_backend_pid()',
    [dbName]
  );
  await client.query(`DROP DATABASE IF EXISTS "${dbName}"`);
  await client.query(`CREATE DATABASE "${dbName}"`);
  await client.end();
  console.log(`Recreated fresh database: ${dbName}`);
}

resetDatabase().catch((err) => {
  console.error('Database reset error:', err.message);
  process.exit(1);
});
