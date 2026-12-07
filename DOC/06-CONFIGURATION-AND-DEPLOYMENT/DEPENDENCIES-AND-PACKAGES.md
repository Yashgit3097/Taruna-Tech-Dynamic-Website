# Dependencies and Packages

## Root (`package.json`)
- `concurrently` (`devDependency`): Powers `npm run dev` to run `server` and `client` together in one terminal.

## Frontend (`client/package.json`)
- **Runtime**: `react`, `react-dom`, `react-router-dom`, `@tanstack/react-query`, `lucide-react`, `socket.io-client`, `tailwindcss`, `@tailwindcss/vite`.
- **Dev**: `vite`, `@vitejs/plugin-react`, `oxlint`, `@types/react`, `@types/react-dom`.
- **Scripts**: `dev` (`vite`), `build` (`vite build`), `lint` (`oxlint`), `preview` (`vite preview`).

## Backend (`server/package.json`)
- **Runtime**: `express`, `pg`, `drizzle-orm`, `socket.io`, `jsonwebtoken`, `bcryptjs`, `multer`, `cors`, `dotenv`.
- **Dev**: `drizzle-kit`.
- **Scripts**: `dev` (`node --watch src/server.js`), `start` (`node src/server.js`), `db:push` (`drizzle-kit push`), `db:ensure` (`node src/database/ensureDb.js`).

---

**Previous:** [Environment Variables](./ENVIRONMENT-VARIABLES.md) | **Next:** [Development Setup](./DEVELOPMENT-SETUP.md)
