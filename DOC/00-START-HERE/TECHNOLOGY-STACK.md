# Technology Stack

Every technology documented below is actually installed and used in this codebase (verified in `client/package.json`, `server/package.json`, and `package.json`).

---

## Frontend Stack (`client/`)

| Technology | Version | Why It Is Used & Where |
| :--- | :--- | :--- |
| **React** | `^19.3.1` | Core UI library rendering all pages, modals, and the Admin CMS (`client/src/main.jsx`, `client/src/App.jsx`). |
| **Vite** | `^8.4.0` | Fast development server and production bundler (`client/vite.config.js`). |
| **React Router DOM** | `^7.18.7` | Client-side routing across 17 routes with `lazy()` code splitting and `<ProtectedRoute>` (`client/src/router/index.jsx`). |
| **TanStack React Query** | `^5.108.4` | Caches API responses (`['page', domain]` and `['admin', domain]`), handles loading/error states, and enables instant cache invalidation (`client/src/app/query/queryClient.js`, `client/src/hooks/usePageData.js`, `client/src/features/dashboard/hooks/useAdminData.js`). |
| **Tailwind CSS** | `^4.3.5` | Utility-first styling via `@tailwindcss/vite`, paired with custom glassmorphism classes (`glass-card`, `btn-gradient`, `text-gradient`) in `client/src/index.css`. |
| **Lucide React** | `^1.87.0` | Crisp SVG icon library, dynamically resolved by name from DB strings via `client/src/components/common/IconResolver.jsx`. |
| **Socket.IO Client** | `^4.8.4` | Listens for `cms:updated` events from the backend and invalidates React Query caches automatically (`client/src/app/realtime/socketClient.js`). |
| **Native `fetch` API** | Built-in | Used in `client/src/app/api/apiClient.js` to make HTTP requests (this project does **not** use Axios). |

---

## Backend Stack (`server/`)

| Technology | Version | Why It Is Used & Where |
| :--- | :--- | :--- |
| **Node.js (ESM)** | ES Modules | Runtime environment (`"type": "module"` in `server/package.json`). |
| **Express** | `^5.3.0` | HTTP web framework handling middleware, static `/uploads`, and all `/api/*` routes (`server/src/app.js`). |
| **PostgreSQL (`pg`)** | `^8.23.1` | Relational database driver creating a connection pool (`pg.Pool`) to local PostgreSQL (`server/src/database/db.js`). |
| **Drizzle ORM** | `^0.45.4` | Type-safe SQL query builder and schema definition layer (`server/src/database/schema/*.schema.js`) with `drizzle-kit` (`^0.31.11`) for pushing schema changes (`server/drizzle.config.js`). |
| **Socket.IO** | `^4.8.4` | WebSocket + polling server attached to `http.Server` to broadcast live CMS updates (`server/src/realtime/socket.js`). |
| **JSON Web Token (`jsonwebtoken`)** | `^9.0.3` | Signs and verifies 7-day admin authentication tokens (`server/src/common/auth/jwt.js`). |
| **bcryptjs** | `^3.0.3` | Hashes and verifies admin passwords securely (`server/src/modules/auth/services/authService.js`, `server/src/database/seed.js`). |
| **Multer** | `^2.5.0` | Parses `multipart/form-data` for media uploads (`uploads/`) and PDF resume uploads in memory (`server/src/common/middleware/uploadMiddleware.js`). |
| **Node `zlib`** | Built-in | Compresses uploaded PDF resumes with `gzip` on disk (`.pdf.gz`) and decompresses them on-the-fly with `gunzip` when viewed (`server/src/modules/careers/services/careersService.js`, `server/src/app.js`). |
| **CORS (`cors`)** | `^2.8.6` | Restricts cross-origin requests to localhost dev ports and configured `CLIENT_URL` origins (`server/src/config/cors.js`). |
| **dotenv** | `^18.0.10` | Loads environment variables from `server/.env` (`server/src/config/env.js`). |

---

## Root Tooling

| Tool | Purpose | Where |
| :--- | :--- | :--- |
| **Concurrently** | Runs `server` (`npm run dev`) and `client` (`npm run dev`) together in one terminal via `npm run dev` at the root. | `package.json` |
| **Oxlint** | Fast linter for the frontend codebase (`npm run lint` in `client/`). | `client/package.json` |

---

**Previous:** [Project Overview](./PROJECT-OVERVIEW.md) | **Next:** [Chapter 1 — Understanding Architecture](../01-UNDERSTANDING-ARCHITECTURE/README.md)
