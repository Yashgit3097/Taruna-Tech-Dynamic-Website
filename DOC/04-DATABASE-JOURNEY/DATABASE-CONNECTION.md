# Database Connection

Let's look inside `server/src/database/db.js` to see how Node connects to your local PostgreSQL server:

```js
const isLocalDb =
  env.databaseUrl.includes('localhost') || env.databaseUrl.includes('127.0.0.1');

export const pool = new Pool({
  connectionString: env.databaseUrl,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
  ssl: isLocalDb ? false : { rejectUnauthorized: false },
});

export const db = drizzle(pool, { schema });
```

---

## Key Details

- **Connection Pooling (`max: 20`)**: Instead of opening a new TCP connection for every HTTP request, `pg.Pool` keeps up to 20 reusable connections ready.
- **Automatic SSL Detection**: When `DATABASE_URL` points to `localhost` or `127.0.0.1` (as configured in `server/.env`), `ssl` is `false`. If deployed to a hosted cloud PostgreSQL that requires TLS, `ssl` automatically switches to `{ rejectUnauthorized: false }`.
- **Idle & Connect Timeouts**: Idle connections close after 30 seconds (`30000 ms`), and connection attempts fail fast after 5 seconds (`5000 ms`) rather than hanging requests indefinitely.

---

**Previous:** [Database Architecture](./DATABASE-ARCHITECTURE.md) | **Next:** [Schema and Models](./SCHEMA-AND-MODELS.md)
