# Chapter 3: The Backend Journey

This chapter takes you inside `server/src/`—the Node.js + Express 5 + Socket.IO engine that powers your API, authenticates admins, handles file uploads and compressed PDF resumes, and talks to PostgreSQL.

---

## Documents in This Chapter

1. [Backend Architecture](./BACKEND-ARCHITECTURE.md) — The 4-layer module pattern (`routes → controller → service → repository`).
2. [Server Startup Flow](./SERVER-STARTUP-FLOW.md) — What happens when `node src/server.js` boots.
3. [Routes and Endpoints](./ROUTES-AND-ENDPOINTS.md) — How `server/src/app.js` mounts all 15 modules.
4. [Controllers and Services](./CONTROLLERS-AND-SERVICES.md) — Request handling, validation, and `buildPartialPatch`.
5. [Middleware and Validation](./MIDDLEWARE-AND-VALIDATION.md) — CORS, JSON parsing, Multer uploads, and `realtimeSyncMiddleware`.
6. [Authentication and Authorization](./AUTHENTICATION-AND-AUTHORIZATION.md) — `bcryptjs`, JWT signing, and `requireAuth`.
7. [Error Handling](./ERROR-HANDLING.md) — `AppError` and the global `errorHandler`.
8. [Backend Execution Flow](./BACKEND-EXECUTION-FLOW.md) — Step-by-step trace of a backend request.

---

**Previous:** [Chapter 2 — Frontend Execution Flow](../02-FRONTEND-JOURNEY/FRONTEND-EXECUTION-FLOW.md) | **Next:** [Backend Architecture](./BACKEND-ARCHITECTURE.md)
