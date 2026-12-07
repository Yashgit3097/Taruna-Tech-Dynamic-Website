# Frontend Architecture

The frontend (`client/`) is a **React 19 Single-Page Application (SPA)** built with **Vite 8** and **Tailwind CSS v4**. Rather than putting all components into one giant `components/` folder, it separates **shared infrastructure** from **feature modules**.

---

## The Three Layers Inside `client/src/`

### 1. App Infrastructure (`app/` & `config/`)
Code that runs across the entire application:
- `client/src/config/env.js`: Detects whether you are on `localhost`/`127.0.0.1` (`http://localhost:5000`) or production (`VITE_API_BASE_URL` or `window.location.origin`).
- `client/src/app/api/apiClient.js`: The single gateway for every HTTP `fetch()` call, JWT token storage (`localStorage`), media URL resolution, and `diffPatch()`.
- `client/src/app/query/queryClient.js`: Configures TanStack React Query (`staleTime: 30_000`, `gcTime: 10 * 60_000`, `retry: 1`).
- `client/src/app/realtime/socketClient.js`: Connects to Socket.IO and invalidates React Query caches on `cms:updated`.

### 2. Shared UI & Hooks (`components/`, `hooks/`, `data/`)
Reusable building blocks shared by multiple pages:
- `client/src/hooks/usePageData.js`: Every public page calls this hook to fetch its own page data alongside global `brand` and `contact` data.
- `client/src/components/layout/Navbar.jsx` & `Footer.jsx`: Persistent top navigation and footer.
- `client/src/components/common/`: `BrandLogo.jsx`, `IconResolver.jsx`, `SeoHead.jsx`, `ServicesGrid.jsx`.
- `client/src/components/feedback/`: `PageLoader.jsx`, `ConsultationModal.jsx`, `LegalModal.jsx`.
- `client/src/components/ui/`: `BackgroundEffects.jsx`, `Reveal.jsx` (scroll-triggered animations & animated counters).

### 3. Feature Modules (`features/`)
Each route/domain has its own self-contained folder under `client/src/features/`:
`about`, `auth`, `blog`, `careers`, `contact`, `dashboard`, `education`, `global`, `home`, `products`, `projects`, `services`.

---

## Note on Unused Styling File
`client/src/App.css` exists from the initial Vite scaffold, while actual application styles (`@import "tailwindcss";`, `.glass-card`, `.btn-gradient`, `.text-gradient`, marquee animations, and custom scrollbars) live in `client/src/index.css`.

---

**Previous:** [Chapter 2 Overview](./README.md) | **Next:** [Application Entry Point](./APPLICATION-ENTRY-POINT.md)
