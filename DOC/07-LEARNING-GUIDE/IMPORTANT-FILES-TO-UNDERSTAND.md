# Important Files to Understand

If you deeply understand these 12 files, you understand the entire Taruna Technology platform:

| # | File | Why It Matters |
| :--- | :--- | :--- |
| 1 | `client/src/App.jsx` | Mounts React Query and the global Socket.IO `RealtimeBridge`. |
| 2 | `client/src/router/index.jsx` | Defines all 17 routes with `lazy()` code splitting and `<ProtectedRoute>`. |
| 3 | `client/src/app/api/apiClient.js` | Every `fetch` call, JWT header injection, `resolveMediaUrl`, and `diffPatch`. |
| 4 | `client/src/hooks/usePageData.js` | Powers every public page with parallel page + brand + contact queries. |
| 5 | `client/src/features/dashboard/hooks/useAdminData.js` | Lazy per-tab queries, error/retry state, and optimistic lead/demo mutations. |
| 6 | `client/src/features/dashboard/pages/AdminDashboardPage.jsx` | The Admin CMS shell, draft diffing, and split-view live preview. |
| 7 | `server/src/server.js` | Boots DB seeding, 6-hour resume cleanup, Express, and Socket.IO. |
| 8 | `server/src/app.js` | Registers CORS, JSON parser, `realtimeSyncMiddleware`, `/uploads`, and all 15 routers. |
| 9 | `server/src/realtime/socket.js` | Automatically broadcasts `cms:updated` after every successful mutation. |
| 10 | `server/src/database/db.js` | Configures `pg.Pool` and Drizzle ORM. |
| 11 | `server/src/common/utils/patchHelper.js` | Whitelists `PATCH` fields via `buildPartialPatch`. |
| 12 | `server/src/modules/careers/services/careersService.js` | PDF magic-byte validation, `zlib.gzip` compression, and 30-day auto-expiry. |

---

**Previous:** [How to Read This Codebase](./HOW-TO-READ-THIS-CODEBASE.md) | **Next:** [Common Terminology](./COMMON-TERMINOLOGY.md)
