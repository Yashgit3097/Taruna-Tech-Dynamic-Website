# Authentication and Authorization

Only administrators should be able to edit website content or read customer inquiries. Here is how your backend protects those routes.

---

## 1. Password Hashing & Login (`server/src/modules/auth/`)

- Passwords are **never** stored in plain text. `seed.js` and `authService.changePassword` hash passwords with `bcryptjs` (`bcrypt.hash(password, 10)`).
- When `POST /api/auth/login` runs (`authController.login` → `authService.login`):
  1. Looks up the admin in PostgreSQL via `authRepository.findByUsername(username.trim())`.
  2. Compares the submitted password with `admin.passwordHash` using `bcrypt.compare(...)`.
  3. On match, signs a **7-day JWT** via `signToken({ id, username, role })` (`server/src/common/auth/jwt.js`) using `env.jwtSecret`.
  4. Returns `{ token, admin: { id, username, role } }`.

---

## 2. Protecting Admin Routes (`server/src/common/middleware/authMiddleware.js`)

Every `/api/admin/*` route attaches `requireAuth`:
```js
export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  const token = authHeader.slice(7);
  try {
    req.admin = verifyToken(token);
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}
```
- If valid, `req.admin` is populated and the request proceeds to the controller.
- If missing or invalid, it immediately returns `401 Unauthorized`—and `apiClient.js` on the frontend clears the stale token from `localStorage`.

---

**Previous:** [Middleware and Validation](./MIDDLEWARE-AND-VALIDATION.md) | **Next:** [Error Handling](./ERROR-HANDLING.md)
