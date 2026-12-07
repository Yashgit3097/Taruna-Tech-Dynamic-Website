# Backend Architecture

Every domain feature in `server/src/modules/` follows a clean **4-layer separation of concerns**:

```text
HTTP Request
   ↓
Routes        (maps URL + HTTP method + middleware like requireAuth / uploadResumePdf)
   ↓
Controller    (extracts req.body / req.params / req.file, calls service, sends JSON or next(err))
   ↓
Service       (enforces business rules, validation, patch whitelisting, compression, throws AppError)
   ↓
Repository    (executes Drizzle ORM SQL queries against PostgreSQL)
```

---

## Why This Matters

- **Routes stay tiny**: `homeRoutes.js` is only 11 lines—just URLs and middleware.
- **Controllers stay thin**: They never touch SQL or `db` directly; they just translate HTTP to JS calls and forward errors via `next(err)`.
- **Services hold the brains**: For example, `careersService.js` verifies `%PDF-` magic bytes, compresses resumes with `zlib.gzip`, and calculates 30-day expiration timestamps.
- **Repositories own SQL**: Only repositories import `db` from `server/src/database/db.js`.

---

## The 15 Backend Modules (`server/src/modules/`)

- **Page/CMS Modules**: `brand`, `home`, `about`, `services`, `products`, `projects`, `education`, `global`, `blog`, `contact`, `careers`
- **Lead Intake Modules**: `consultations`, `demo-requests`
- **System Modules**: `auth` (login/me/change-password), `media` (file upload/replacement)

---

**Previous:** [Chapter 3 Overview](./README.md) | **Next:** [Server Startup Flow](./SERVER-STARTUP-FLOW.md)
