# Chapter 2: The Frontend Journey

This chapter walks you through everything inside `client/`—from the moment `client/index.html` loads in the browser to how React renders pages, caches API data, protects `/admin`, and updates the UI in real time.

---

## Documents in This Chapter

1. [Frontend Architecture](./FRONTEND-ARCHITECTURE.md) — How `client/src/` is organized by features, shared layout, and infrastructure.
2. [Application Entry Point](./APPLICATION-ENTRY-POINT.md) — `index.html` → `main.jsx` → `App.jsx` (`QueryClientProvider` + `RealtimeBridge`).
3. [Routing and Page Flow](./ROUTING-AND-PAGE-FLOW.md) — All 17 routes in `client/src/router/index.jsx`, lazy loading, and `ProtectedRoute`.
4. [Component Architecture](./COMPONENT-ARCHITECTURE.md) — `Navbar`, `Footer`, modals, SEO, and the modular Admin Dashboard.
5. [State Management](./STATE-MANAGEMENT.md) — TanStack React Query, `usePageData`, `useAdminData`, and `draftEdits`.
6. [API Integration](./API-INTEGRATION.md) — `client/src/app/api/apiClient.js`, JWT headers, `resolveMediaUrl`, and `diffPatch`.
7. [Frontend Execution Flow](./FRONTEND-EXECUTION-FLOW.md) — Step-by-step execution trace when a user visits or edits a page.

---

**Previous:** [Chapter 1 — Application Data Flow](../01-UNDERSTANDING-ARCHITECTURE/APPLICATION-DATA-FLOW.md) | **Next:** [Frontend Architecture](./FRONTEND-ARCHITECTURE.md)
