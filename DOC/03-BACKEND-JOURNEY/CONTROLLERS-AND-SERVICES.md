# Controllers and Services

Let's look at how a typical module processes data using `homeController.js` and `homeService.js` (`server/src/modules/home/`), plus `careersService.js` for complex logic.

---

## 1. Controllers (`*Controller.js`)

Controllers are thin adapters between Express (`req`, `res`, `next`) and Services. For example, in `server/src/modules/home/controllers/homeController.js`:
- `get(_req, res, next)` calls `homeService.getPageData()` and sends `res.json(...)`.
- `patchSettings(req, res, next)` passes `req.body` to `homeService.patchSettings(req.body)` and returns `{ settings }`.
- Every async method wraps its call in `try { ... } catch (err) { next(err); }` so errors always reach `errorHandler`.

---

## 2. Services (`*Service.js`)

Services enforce business rules before touching the database:

### Whitelisted Partial Updates (`buildPartialPatch`)
In `server/src/common/utils/patchHelper.js`:
```js
export function buildPartialPatch(body, allowedKeys) {
  const patch = {};
  for (const key of allowedKeys) {
    if (Object.prototype.hasOwnProperty.call(body, key) && body[key] !== undefined) {
      patch[key] = body[key];
    }
  }
  if (Object.keys(patch).length === 0) {
    throw new AppError('No valid fields provided to update', 400);
  }
  return patch;
}
```
`homeService.js`, `brandService.js`, `aboutService.js`, `contactService.js`, etc. each define an `ALLOWED_KEYS` array. This guarantees an attacker cannot inject unexpected columns like `id` or unknown fields into an `UPDATE` query.

### Real Business Logic Example: `careersService.js`
In `server/src/modules/careers/services/careersService.js`:
- **`submitApplication(body, file)`**: Validates required fields, checks that `file.buffer` starts with `%PDF-` (magic bytes), compresses the PDF with `zlib.gzip` (level 9), saves `.pdf.gz` (or `.pdf` if compression didn't shrink it) to `uploads/resume/`, and records both `resumeSizeBytes` and `resumeCompressedBytes`.
- **`updateApplicationStatus(id, status)`**: When status is set to `'reviewed'`, `'shortlisted'`, or `'rejected'`, it sets `reviewedAt = now` and `resumeExpiresAt = now + 30 days`.

---

**Previous:** [Routes and Endpoints](./ROUTES-AND-ENDPOINTS.md) | **Next:** [Middleware and Validation](./MIDDLEWARE-AND-VALIDATION.md)
