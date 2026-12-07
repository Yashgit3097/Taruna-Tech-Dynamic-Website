# Error Handling

Instead of repeating `res.status(400).json(...)` in every service and repository, the backend uses a single custom error class and one global Express error handler (`server/src/common/errors/AppError.js`).

---

## 1. `AppError` Class

```js
export class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
  }
}
```

Whenever a service detects a bad input, missing record, or unauthorized action, it throws `new AppError('...', 400 | 401 | 404)`.

---

## 2. Global `errorHandler`

Registered at the very bottom of `server/src/app.js` (`app.use(errorHandler)`):
```js
export function errorHandler(err, _req, res, _next) {
  const status = err.statusCode || 500;
  if (status >= 500) {
    console.error('Server error:', err);
  }
  res.status(status).json({ error: err.message || 'Internal server error' });
}
```

- **Operational errors (4xx)**—like `'Invalid credentials'` (`401`) or `'No valid fields provided to update'` (`400`)—are returned cleanly as `{ error: "..." }` without cluttering server logs.
- **Unexpected errors (500)**—like a database connection failure—are logged to the server console and returned as `{ error: err.message || 'Internal server error' }`.
- On the frontend, `apiClient.js` reads `data.error` and throws `new Error(data.error)`, which React Query or toast notifications display to the user.

---

**Previous:** [Authentication and Authorization](./AUTHENTICATION-AND-AUTHORIZATION.md) | **Next:** [Backend Execution Flow](./BACKEND-EXECUTION-FLOW.md)
