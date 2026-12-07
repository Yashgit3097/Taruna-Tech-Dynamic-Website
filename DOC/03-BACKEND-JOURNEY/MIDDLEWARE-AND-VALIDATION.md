# Middleware and Validation

Every incoming HTTP request passes through a chain of middleware before (and after) reaching a controller.

---

## 1. Global Middleware (`server/src/app.js`)

1. **`corsMiddleware` (`server/src/config/cors.js`)**:
   - Allows requests with no `origin` (like curl/server-to-server), any `http://localhost:*` or `http://127.0.0.1:*` port, and any origin listed in `CLIENT_URL`.
   - Rejects unknown origins with `new Error('CORS blocked for origin: ...')`.
2. **`express.json({ limit: '10mb' })`**:
   - Parses JSON request bodies (up to 10 MB, generous enough for long rich-text blog posts or legal policy HTML/JSON).
3. **`realtimeSyncMiddleware` (`server/src/realtime/socket.js`)**:
   - Skips `GET`, `HEAD`, `OPTIONS`.
   - For `POST`, `PUT`, `PATCH`, `DELETE`, attaches a `res.on('finish')` listener.
   - If the response status is `2xx` (and not `/api/auth` or `/api/admin/upload`), it maps the URL path to a domain (`resolveDomainFromPath`) and calls `emitContentUpdate(domain, { method, path })`.

---

## 2. Route-Level Middleware (`server/src/common/middleware/`)

- **`requireAuth` (`authMiddleware.js`)**: Attached to all `/api/admin/*` routes, `/api/auth/me`, and `/api/auth/change-password`.
- **`uploadSingleMedia` (`uploadMiddleware.js`)**: Uses `multer.diskStorage` to save images/videos to `server/uploads/` with sanitized filenames (`${Date.now()}_${safeBase}${ext}`), up to **100 MB**.
- **`uploadResumePdf` (`uploadMiddleware.js`)**: Uses `multer.memoryStorage()` (up to **10 MB**) and checks both `application/pdf` MIME type and `.pdf` extension before passing `req.file.buffer` to `careersController.apply`.

---

## 3. Input Validation

This project does **not** use Zod or Joi. Instead, validation is handled explicitly in Services (`server/src/modules/*/services/`) and `patchHelper.js` (`buildPartialPatch`), throwing `AppError(..., 400)` when required fields are missing or invalid.

---

**Previous:** [Controllers and Services](./CONTROLLERS-AND-SERVICES.md) | **Next:** [Authentication and Authorization](./AUTHENTICATION-AND-AUTHORIZATION.md)
