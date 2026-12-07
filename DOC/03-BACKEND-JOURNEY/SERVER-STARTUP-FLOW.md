# Server Startup Flow

When you run `npm run dev` or `npm start` inside `server/`, Node executes `server/src/server.js`. Let's trace every line of its startup sequence:

---

## Step-by-Step Boot Sequence (`server/src/server.js`)

1. **Import Express App & Config**:
   - `env` (`server/src/config/env.js`) runs `import 'dotenv/config'` and reads `PORT` (default `5000`), `DATABASE_URL`, `JWT_SECRET`, and `CLIENT_URL`.
   - `app` (`server/src/app.js`) builds the Express application with all middleware and routes.
2. **Seed Database (`seedDatabase()`)**:
   - `start()` awaits `seedDatabase()` (`server/src/database/seed.js`).
   - It ensures newer columns/tables exist (`courses.details`, `contact_settings.terms_of_service`, `career_jobs`, `career_applications`) and inserts default rows **only if each table is empty** (e.g., default admin `admin` / `123456`, brand, home, services, products, etc.).
   - If the database is unreachable, it logs a warning (`Database seed warning...`) rather than crashing startup immediately.
3. **Run Initial Resume Cleanup (`careersService.cleanupExpiredResumes()`)**:
   - Deletes any `.pdf` / `.pdf.gz` resume files whose `resume_expires_at` timestamp has passed (30 days after an application was reviewed) and stamps `resume_deleted_at`.
4. **Schedule Background Cleanup Interval**:
   - Registers `setInterval(..., 6 * 60 * 60 * 1000).unref()` so expired resumes are cleaned up every **6 hours** without blocking Node from exiting cleanly.
5. **Wrap Express in `http.Server` & Attach Socket.IO**:
   - `const httpServer = http.createServer(app);`
   - `initSocket(httpServer)` (`server/src/realtime/socket.js`) attaches Socket.IO to the same HTTP server and port.
6. **Listen on Port**:
   - `httpServer.listen(env.port, ...)` logs `Server + Socket.IO running on http://localhost:5000`.

---

**Previous:** [Backend Architecture](./BACKEND-ARCHITECTURE.md) | **Next:** [Routes and Endpoints](./ROUTES-AND-ENDPOINTS.md)
