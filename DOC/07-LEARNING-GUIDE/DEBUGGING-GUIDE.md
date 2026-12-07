# Debugging Guide

## 1. "Failed to load section data" / Network Error on Frontend
- **Check if `server` is running**: Visit `http://localhost:5000/api/health`. You should see `{"ok":true,...}`.
- **Check `client/src/config/env.js`**: On `localhost`, requests go to `http://localhost:5000`.
- **Check CORS**: `server/src/config/cors.js` allows `localhost:*`, `127.0.0.1:*`, and `CLIENT_URL` from `server/.env`.

## 2. Database Connection Warning on Server Boot
- Check `DATABASE_URL` in `server/.env` (`postgresql://postgres:123456@localhost:5432/taruna_tech`).
- Make sure local PostgreSQL is running on port `5432` and the `taruna_tech` database exists (`cd server && npm run db:ensure && npm run db:push`).

## 3. Redirected to `/admin/login` Unexpectedly (401)
- `requireAuth` (`server/src/common/middleware/authMiddleware.js`) returns `401` if the JWT is missing, expired (7 days), or signed with a different `JWT_SECRET`.
- `apiClient.js` automatically calls `clearToken()` on `401`. Simply log in again at `/admin/login`.

## 4. Uploaded Image or Video Not Showing
- Uploads are saved in `server/uploads/` and served at `/uploads/<filename>`.
- Make sure the frontend wraps paths with `resolveMediaUrl(url)` (`client/src/app/api/apiClient.js`) so `/uploads/...` becomes `http://localhost:5000/uploads/...`.

## 5. Live Site Not Updating After Saving in `/admin`
- Open Browser DevTools → **Network → WS** and confirm a Socket.IO connection to `localhost:5000` is active and receiving `cms:updated` events.

---

**Previous:** [Common Terminology](./COMMON-TERMINOLOGY.md) | **Next:** [Chapter 8 — Reference](../08-REFERENCE/README.md)
