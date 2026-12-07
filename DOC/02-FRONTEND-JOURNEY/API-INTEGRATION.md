# API Integration

All communication between React and Express goes through a single file: `client/src/app/api/apiClient.js`.

---

## 1. Base URL Resolution (`client/src/config/env.js`)

Before sending any request, `env.js` decides the backend URL:
- If `window.location.hostname` is `localhost` or `127.0.0.1`: uses `VITE_LOCAL_API_BASE_URL` or defaults to `http://localhost:5000`.
- Otherwise (production): uses `VITE_API_BASE_URL` or falls back to `window.location.origin`.

---

## 2. The Core `request(path, options)` Wrapper

Every method on the exported `api` object calls `request(path, options)` in `client/src/app/api/apiClient.js`:
1. Reads the JWT from `localStorage` via `getToken()` (`key: 'taruna_admin_token'`).
2. Sets `Content-Type: application/json` **unless** `options.body instanceof FormData` (for file uploads, the browser must set the `multipart/form-data` boundary automatically).
3. Attaches `Authorization: Bearer <token>` if a token exists.
4. Calls `fetch(url, { ...options, headers })`.
5. Parses JSON safely (`await res.json().catch(() => ({}))`).
6. If `!res.ok`:
   - If `res.status === 401` and a token was present, it calls `clearToken()` automatically.
   - Throws `new Error(data.error || 'Request failed (status)')`, which TanStack Query or `try/catch` handlers catch and display to the user.

---

## 3. Helper Functions in `apiClient.js`

- **`resolveMediaUrl(url)`**: If `url` starts with `/uploads/`, prepends `env.apiBaseUrl` (e.g., `http://localhost:5000/uploads/...`) so images, videos, and PDFs load from the Express static server.
- **`diffPatch(initial, current)`**: Compares two snapshots (skipping `id` and `updatedAt`) and returns an object containing **only the modified keys**.
- **`uploadFile(file, previousUrl)`**: Wraps `file` and `previousUrl` into `FormData` and `POST`s to `/api/admin/upload` so the server can save the new file and delete the old one.

---

**Previous:** [State Management](./STATE-MANAGEMENT.md) | **Next:** [Frontend Execution Flow](./FRONTEND-EXECUTION-FLOW.md)
