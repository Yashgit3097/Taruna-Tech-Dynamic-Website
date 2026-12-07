# User Request Lifecycle (Visiting `/`)

Let's walk through what happens from the instant a visitor types `http://localhost:5173/` into their browser:

1. **Browser Loads Shell**: Vite serves `client/index.html`, which runs `client/src/main.jsx` → `client/src/App.jsx`.
2. **Realtime Socket Opens**: `<RealtimeBridge />` runs `useRealtimeSync()` (`client/src/app/realtime/socketClient.js`), opening a WebSocket to `http://localhost:5000`.
3. **Router Matches `/`**: `AppRouter` (`client/src/router/index.jsx`) lazy-loads `HomePage.jsx` inside `<Suspense fallback={<PageLoader />}>`.
4. **Hook Triggers 3 Queries**: `HomePage` calls `usePageData(api.getHome)` (`client/src/hooks/usePageData.js`), firing `GET /api/home`, `GET /api/brand`, and `GET /api/contact`.
5. **Express Handles `/api/home`**:
   - `corsMiddleware` → `express.json()` → `realtimeSyncMiddleware`
   - `homeRoutes.js` → `homeController.get` → `homeService.getPageData` → `homeRepository.getPageData`.
   - Drizzle runs 8 parallel `SELECT` queries against PostgreSQL (`home_settings`, `why_choose_items`, `services`, `stats`, `countries`, `partners`, `visitor_regions`, `testimonials`).
6. **React Paints the Page**: `HomePage` receives `{ data, brand, contact, footerServices }`, renders `Navbar`, Hero video (`resolveMediaUrl(settings.heroBgVideoUrl)`), all homepage sections, and `Footer`.

---

**Previous:** [Chapter 5 Overview](./README.md) | **Next:** [Login and Authentication Flow](./LOGIN-AND-REGISTRATION-FLOW.md)
