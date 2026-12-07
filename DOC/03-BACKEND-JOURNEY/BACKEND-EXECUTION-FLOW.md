# Backend Execution Flow

Let's trace an authenticated `POST /api/admin/upload` media upload from arrival to response:

1. **Request Arrives**: Express receives `POST /api/admin/upload` with `Authorization: Bearer <token>` and `FormData` (`file`, `previousUrl`).
2. **Global Middleware**:
   - `corsMiddleware` validates the origin.
   - `express.json()` sees `multipart/form-data` and skips JSON parsing.
   - `realtimeSyncMiddleware` hooks `res.on('finish')` (it will ignore `/api/admin/upload` so uploading a file doesn't trigger a premature page reload before the admin clicks Save).
3. **Route Matching (`server/src/modules/media/routes/mediaRoutes.js`)**:
   - `requireAuth` verifies the JWT.
   - `uploadSingleMedia` (Multer) streams the file to `server/uploads/<timestamp>_<name>`.
4. **Route Handler**:
   - Checks `if (!req.file)` → `next(new AppError('No file uploaded', 400))`.
   - Calls `deleteOldUpload(req.body?.previousUrl, req.file.filename)` to remove the replaced `/uploads/...` file from disk safely (verifying path traversal with `targetPath.startsWith(uploadsDir + path.sep)`).
   - Responds with `{ url: '/uploads/...', filename, mimetype }`.

---

## Backend Request Lifecycle Diagram

```mermaid
flowchart LR
    Req["Incoming HTTP Request"] --> Cors["corsMiddleware"]
    Cors --> Json["express.json (10MB)"]
    Json --> RTS["realtimeSyncMiddleware"]
    RTS --> Route["Module Router"]
    Route -->|"Protected route"| Auth["requireAuth (JWT)"]
    Auth --> Ctrl["Controller"]
    Route -->|"Public route"| Ctrl
    Ctrl --> Svc["Service (Rules & Validation)"]
    Svc --> Repo["Repository (Drizzle ORM)"]
    Repo --> PG["PostgreSQL"]
    Ctrl -->|"next(err)"| Err["errorHandler (AppError)"]
    Ctrl -->|"2xx JSON"| Res["HTTP Response"]
    Res -->|"On finish (2xx mutation)"| IO["Socket.IO emit('cms:updated')"]
```

---

**Previous:** [Error Handling](./ERROR-HANDLING.md) | **Next:** [Chapter 4 — The Database Journey](../04-DATABASE-JOURNEY/README.md)
