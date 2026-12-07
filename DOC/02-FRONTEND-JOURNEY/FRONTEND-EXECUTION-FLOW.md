# Frontend Execution Flow

Let's trace the exact sequence of events inside the browser when a user opens `/products` and submits a demo request.

---

## Step-by-Step Trace

1. **Boot**: `client/index.html` loads `client/src/main.jsx`, which mounts `App` (`client/src/App.jsx`).
2. **Providers**: `App` initializes `QueryClientProvider` and `RealtimeBridge` (`useRealtimeSync()` opens a Socket.IO connection to `http://localhost:5000`).
3. **Route Match**: `AppRouter` (`client/src/router/index.jsx`) matches `/products` and lazy-loads `ProductsPage.jsx` while showing `PageLoader`.
4. **Data Fetch**: `ProductsPage` calls `usePageData(api.getProducts)`:
   - Fires `GET /api/products`, `GET /api/brand`, and `GET /api/contact` in parallel via `apiClient.js`.
   - While `loading` is `true`, `ProductsPage` renders a loading state; once resolved, it renders the hero video, product cards, and `Footer`.
5. **User Interaction**: The user clicks **Request Demo** on a product card.
6. **Modal & Submission**: `RequestDemoModal` (`client/src/features/products/components/RequestDemoModal.jsx`) opens, collects name, email, phone, company, and message, and calls `api.submitDemoRequest(payload)` (`POST /api/demo-requests`).
7. **Server & Real-Time Update**: Express saves the row in PostgreSQL (`demo_requests` table) and `realtimeSyncMiddleware` emits `cms:updated` with `domain: 'demo-requests'`.
8. **Admin Tab Auto-Refresh**: If the admin currently has `/admin` open in another window, `useRealtimeSync` invalidates `['admin', 'demo-requests']`, and the new demo request appears in the Admin Dashboard immediately!

---

**Previous:** [API Integration](./API-INTEGRATION.md) | **Next:** [Chapter 3 — The Backend Journey](../03-BACKEND-JOURNEY/README.md)
