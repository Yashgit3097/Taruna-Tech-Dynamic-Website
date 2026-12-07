# Routes and Endpoints

`server/src/app.js` is the central switchboard where all middleware, static file handlers, and module routers are mounted.

---

## How `server/src/app.js` Orders Everything

Order in Express matters! `app.js` registers handlers in this exact sequence:

1. **Global Middleware**:
   - `app.use(corsMiddleware)` (`server/src/config/cors.js`)
   - `app.use(express.json({ limit: '10mb' }))`
   - `app.use(realtimeSyncMiddleware)` (`server/src/realtime/socket.js`)
2. **Compressed Resume Streamer (`GET /uploads/resume/:filename`)**:
   - Intercepts requests for `/uploads/resume/*.pdf.gz` before `express.static`, sets `Content-Type: application/pdf`, and pipes the file through `zlib.createGunzip()` so the browser views it as a normal PDF!
3. **Static Uploads (`app.use('/uploads', express.static(path.resolve('uploads')))`)**:
   - Serves uploaded logos, videos, and cover images.
4. **Health Check (`GET /api/health`)**:
   - Returns `{ ok: true, timestamp }`.
5. **Module Routers**:
   - `/api/auth` → `authRoutes`
   - `/api` → `brandRoutes`, `homeRoutes`, `aboutRoutes`, `servicesRoutes`, `productsRoutes`, `educationRoutes`, `contactRoutes`, `consultationRoutes`, `demoRequestRoutes`, `mediaRoutes`, `blogRoutes`, `projectsRoutes`, `globalRoutes`, `careersRoutes`.
6. **Global Error Handler (`app.use(errorHandler)`)**:
   - Must be registered **last** so any `next(err)` from any route or middleware lands here.

> For a complete table of every HTTP endpoint, see [API Reference](../08-REFERENCE/API-REFERENCE.md).

---

**Previous:** [Server Startup Flow](./SERVER-STARTUP-FLOW.md) | **Next:** [Controllers and Services](./CONTROLLERS-AND-SERVICES.md)
