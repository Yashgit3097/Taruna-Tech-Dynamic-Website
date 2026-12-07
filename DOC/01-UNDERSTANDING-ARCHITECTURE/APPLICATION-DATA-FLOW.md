# Application Data Flow

Let's tell the story of **how data moves** in your application—both when a visitor reads a page and when an admin updates it.

---

## Story 1: Reading Data (A Visitor Opens `/services`)

1. The browser loads `client/index.html` and runs `client/src/main.jsx`, which mounts `App` (`client/src/App.jsx`).
2. `AppRouter` (`client/src/router/index.jsx`) matches `/services` and lazy-loads `ServicesPage` (`client/src/features/services/pages/ServicesPage.jsx`).
3. `ServicesPage` calls `usePageData(api.getServices)` (`client/src/hooks/usePageData.js`).
4. `usePageData` fires **three parallel TanStack Query requests**:
   - `['page', 'services']` → `api.getServices()` → `GET http://localhost:5000/api/services`
   - `['page', 'brand']` → `api.getBrand()` → `GET http://localhost:5000/api/brand`
   - `['page', 'contact']` → `api.getContact()` → `GET http://localhost:5000/api/contact`
5. On the Express server (`server/src/app.js`), `GET /api/services` enters `servicesRoutes.js` → `servicesController.get` → `servicesService.getPageData` → `servicesRepository.getPageData`.
6. Drizzle ORM runs SQL `SELECT` queries against `services_settings` and `services` in local PostgreSQL (`taruna_tech`).
7. The JSON response flows back up to `usePageData`, which hands `{ data, brand, contact, footerServices }` to `ServicesPage`.
8. React renders the Navbar, hero video, services grid, process phases, and Footer.

---

## Story 2: Writing Data + Real-Time Sync (Admin Edits a Headline)

1. In `AdminDashboardPage` (`client/src/features/dashboard/pages/AdminDashboardPage.jsx`), the admin edits the Hero Title.
2. React stores only the modified keys in `draftEdits` state, and `AdminLivePreview` (`client/src/features/dashboard/components/AdminLivePreview.jsx`) immediately previews the change.
3. The admin clicks **Save Changes**. `saveSettings()` runs `diffPatch(initialSlice, currentSlice)` (`client/src/app/api/apiClient.js`) so **only the changed field** is sent via `PATCH /api/admin/home/settings` with `Authorization: Bearer <token>`.
4. Express runs:
   - `corsMiddleware` → `express.json()` → `realtimeSyncMiddleware` (attaches a `res.on('finish')` listener)
   - `requireAuth` (`server/src/common/middleware/authMiddleware.js`) verifies the JWT.
   - `homeController.patchSettings` → `homeService.patchSettings` (runs `buildPartialPatch`) → `homeRepository.patchSettings`.
   - Drizzle executes `UPDATE home_settings SET ... WHERE id = 1 RETURNING *`.
5. Express responds `200 OK`.
6. Because the response was `2xx` and the method was `PATCH`, `realtimeSyncMiddleware` (`server/src/realtime/socket.js`) sees `/home` in the URL and broadcasts `io.emit('cms:updated', { domain: 'home', ... })`.
7. Every open browser tab running `useRealtimeSync()` (`client/src/app/realtime/socketClient.js`) hears `cms:updated` and calls `queryClient.invalidateQueries({ queryKey: ['page', 'home'] })`.
8. Any visitor viewing `/` automatically refetches `/api/home` and sees the updated headline live!

---

**Previous:** [Project Folder Structure](./PROJECT-FOLDER-STRUCTURE.md) | **Next:** [Chapter 2 — The Frontend Journey](../02-FRONTEND-JOURNEY/README.md)
