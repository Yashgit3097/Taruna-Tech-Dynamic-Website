# Environment Variables

## Backend (`server/.env` — read by `server/src/config/env.js`)

| Variable | Default / Current Local Value | Purpose |
| :--- | :--- | :--- |
| `PORT` | `5000` | Port where Express + Socket.IO listen. |
| `DATABASE_URL` | `postgresql://postgres:123456@localhost:5432/taruna_tech` | PostgreSQL connection string used by `pg.Pool` (`server/src/database/db.js`) and `drizzle.config.js`. |
| `JWT_SECRET` | `taruna_tech_super_secret_jwt_key_2026` | Secret key used by `jsonwebtoken` to sign and verify 7-day admin tokens. |
| `CLIENT_URL` | `http://localhost:5173` | Comma-separated allowed CORS origins (`server/src/config/cors.js`). |

---

## Frontend (`client/src/config/env.js`)

Vite exposes variables prefixed with `VITE_`:

| Variable | Behavior |
| :--- | :--- |
| `VITE_LOCAL_API_BASE_URL` | Used when running on `localhost` or `127.0.0.1`. Defaults to `http://localhost:5000`. |
| `VITE_API_BASE_URL` | Used in non-localhost environments. Falls back to `window.location.origin` if unset. |

---

**Previous:** [Chapter 6 Overview](./README.md) | **Next:** [Dependencies and Packages](./DEPENDENCIES-AND-PACKAGES.md)
