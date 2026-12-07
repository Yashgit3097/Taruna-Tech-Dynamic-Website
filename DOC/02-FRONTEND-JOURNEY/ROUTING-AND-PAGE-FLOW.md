# Routing and Page Flow

Routing is handled in `client/src/router/index.jsx` using **React Router DOM v7**.

---

## Lazy Code Splitting (`lazy` + `Suspense`)

Every page in `client/src/router/index.jsx` is imported with `React.lazy(...)` and wrapped in `<Suspense fallback={<PageLoader />}>`:
- Why? A visitor opening `/` does **not** download the 260KB+ `AdminDashboardPage` bundle! Vite splits each page into its own JS chunk and loads it only when navigated to.
- While a chunk is downloading, `PageLoader` (`client/src/components/feedback/PageLoader.jsx`) displays a smooth loading screen.

---

## Complete Route Map

| Path | Component | Access |
| :--- | :--- | :--- |
| `/` | `HomePage` | Public |
| `/about` | `AboutPage` | Public |
| `/services` | `ServicesPage` | Public |
| `/services/:slug` | `ServiceDetailPage` | Public |
| `/products` | `ProductsPage` | Public |
| `/projects` | `ProjectsPage` | Public |
| `/projects/:slug` | `ProjectDetailPage` | Public |
| `/education` | `EducationPage` | Public |
| `/education/:slug` | `CourseDetailPage` | Public |
| `/careers` | `CareersPage` | Public |
| `/global` | `GlobalReachPage` | Public |
| `/blog` | `BlogPage` | Public |
| `/blog/:slug` | `BlogPostPage` | Public |
| `/contact` | `ContactPage` | Public |
| `/admin/login` | `AdminLoginPage` | Public |
| `/admin` | `<ProtectedRoute><AdminDashboardPage /></ProtectedRoute>` | **Protected (JWT)** |
| `*` | `<Navigate to="/" replace />` | Catch-all redirect |

---

## How `<ProtectedRoute>` Works (`client/src/features/auth/components/ProtectedRoute.jsx`)

1. On mount, it checks `getToken()` (`localStorage.getItem('taruna_admin_token')`).
2. If no token exists, `status` starts as `'unauthenticated'` and immediately redirects to `/admin/login`.
3. If a token exists, `status` starts as `'checking'`, renders `"Verifying session..."`, and calls `api.me()` (`GET /api/auth/me`).
4. If the server confirms the JWT is valid, `status` becomes `'authenticated'` and `<AdminDashboardPage />` renders.
5. If `api.me()` fails (expired or tampered token), `clearToken()` removes the token and redirects to `/admin/login`.

---

## Routing Flow Diagram

```mermaid
flowchart TD
    URL["Browser URL"] --> Router["AppRouter (router/index.jsx)"]
    Router -->|"/, /about, /services, ..."| Public["Lazy-loaded Public Page"]
    Router -->|"/admin/login"| Login["AdminLoginPage"]
    Router -->|"/admin"| Guard["ProtectedRoute"]
    Guard -->|"No token in localStorage"| Redirect["Redirect -> /admin/login"]
    Guard -->|"Token found -> api.me()"| Verify{"GET /api/auth/me"}
    Verify -->|"200 OK"| Dash["AdminDashboardPage"]
    Verify -->|"401 Error"| Clear["clearToken() -> /admin/login"]
```

---

**Previous:** [Application Entry Point](./APPLICATION-ENTRY-POINT.md) | **Next:** [Component Architecture](./COMPONENT-ARCHITECTURE.md)
