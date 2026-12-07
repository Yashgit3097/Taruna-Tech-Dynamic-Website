# Database Architecture

Your backend uses **PostgreSQL** paired with **Drizzle ORM** (`drizzle-orm/node-postgres`) and `pg` (`pg.Pool`).

---

## Why Drizzle ORM?

- **Schema as JavaScript**: Every table is defined in `server/src/database/schema/*.schema.js` using `pgTable(...)`, giving clear column names (`snake_case` in SQL mapped to `camelCase` in JS).
- **Zero-Magic SQL**: Drizzle compiles directly to standard parameterized PostgreSQL queries (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) with `RETURNING *`.
- **Schema Push (`drizzle-kit push`)**: Configured in `server/drizzle.config.js` (`schema: './src/database/schema/index.js'`, `dialect: 'postgresql'`), allowing you to push schema changes directly to PostgreSQL without writing manual SQL migrations.

---

## Database Utility Scripts (`server/src/database/`)

| File | Purpose |
| :--- | :--- |
| `db.js` | Creates `pg.Pool` and exports `db = drizzle(pool, { schema })`. |
| `ensureDb.js` | Connects to the default `postgres` DB and creates `taruna_tech` if it doesn't exist. |
| `resetDb.js` | Drops and recreates the `public` schema (`DROP SCHEMA public CASCADE; CREATE SCHEMA public;`). |
| `seed.js` | Runs on every server boot; ensures compatibility columns/tables exist and seeds default data when tables are empty. |

---

**Previous:** [Chapter 4 Overview](./README.md) | **Next:** [Database Connection](./DATABASE-CONNECTION.md)
