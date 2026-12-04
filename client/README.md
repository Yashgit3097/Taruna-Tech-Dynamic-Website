# Taruna Technology — Frontend Architecture & Flow Story

Welcome to the **Taruna Technology** React frontend! This guide tells the story of how the app boots in the browser, switches pages with the branded loading animation, renders mouse-tracking and canvas effects, and sends partial `PATCH` updates from the Admin Panel.

---

## 1. The Startup Story: From Browser Load to First Paint

When a visitor opens `http://localhost:5173/`:

1. **`index.html`** loads the Google Fonts (`Inter` and `Space Grotesk`) and mounts `<div id="root">`.
2. **`src/main.jsx`** renders `<App />` and imports **`src/index.css`** (Tailwind CSS v4, `.text-gradient`, `.btn-gradient`, `.glass-card`, `.hexagon-clip`, and keyframe animations like `marqueeLeft`, `marqueeRight`, `spinSlow`, `circuitDash`).
3. **`src/App.jsx`** renders **`src/router/index.jsx`** (`AppRouter`), which maps every URL to its feature page:
   - `/` → `HomePage`
   - `/about` → `AboutPage`
   - `/services` → `ServicesPage`
   - `/products` → `ProductsPage`
   - `/education` → `EducationPage`
   - `/contact` → `ContactPage`
   - `/admin/login` → `AdminLoginPage`
   - `/admin` → `ProtectedRoute` → `AdminDashboardPage`
4. **`vite.config.js`** proxies all `/api/*` and `/uploads/*` requests directly to the Express backend on `http://localhost:5000`, so there are no CORS issues during local development.

```mermaid
flowchart LR
  A["index.html"] --> B["src/main.jsx + index.css"]
  B --> C["src/App.jsx"]
  C --> D["src/router/index.jsx"]
  D --> E["Feature Page (Home / About / Services / Products / Education / Contact)"]
  E -->|"fetch /api/*"| F["vite.config.js Proxy -> :5000"]
```

---

## 2. The Page Data & Tab-Switch Loading Story

Every public page uses the **`usePageData(fetcher)`** hook (`src/hooks/usePageData.js`):

1. **Initial Load**:
   - While data is fetching, `loading` is `true` and the page renders **`<PageLoader />`** (`src/components/feedback/PageLoader.jsx`) — the pulsing `CircuitTMark` logo on `#070615`.
   - `usePageData` fetches **only** that page's dedicated endpoint (e.g., `api.getAbout` → `GET /api/about`) in parallel with lightweight shared layout data (`api.getBrand` and `api.getContact`) for `Navbar` and `Footer`.
2. **Tab Switch Animation**:
   - Clicking any link in **`Navbar.jsx`** or **`Footer.jsx`** calls `normalizeHref(href, label)` so legacy hash links (`#about`, `#services`, `#why-choose`, `#analytics`, `#contact`) resolve cleanly to `/about`, `/services`, `/products`, `/education`, and `/contact`.
   - It then calls **`navigateWithLoader(target)`**, which sets `tabLoading = true` (showing `<PageLoader />`), switches the route, scrolls to the top (or target `#section`), and smoothly reveals the new page.

```mermaid
sequenceDiagram
  participant User as Visitor
  participant Nav as Navbar.jsx
  participant Hook as usePageData.js
  participant Loader as PageLoader.jsx
  participant API as Backend (:5000)

  User->>Nav: Clicks "Education" tab
  Nav->>Hook: navigateWithLoader("/education")
  Hook->>Loader: Shows pulsing CircuitTMark loader
  Hook->>API: GET /api/education + /api/brand + /api/contact
  API-->>Hook: JSON data
  Hook-->>User: Renders EducationPage
```

---

## 3. The Admin Auth & Partial `PATCH` Story

### Step A: Logging In & Guarding `/admin`
1. Visiting `/admin` hits **`ProtectedRoute.jsx`** (`src/features/auth/components/ProtectedRoute.jsx`).
2. It checks `getToken()` from `localStorage` (`taruna_admin_token`) and calls `GET /api/auth/me`.
3. If missing or expired, it redirects to **`AdminLoginPage.jsx`** (`/admin/login`), where signing in calls `POST /api/auth/login`, saves the JWT with `setToken()`, and navigates to `/admin`.

### Step B: Dirty-Field `PATCH` Updates (Zero Wasted Payload)
1. **`AdminDashboardPage.jsx`** loads each domain separately (`getBrand`, `getHome`, `getAbout`, `getServices`, `getProducts`, `getEducation`, `getContact`) and stores their initial values in `snapshots`.
2. When you edit a single field (for example, `heroBgVideoUrl` or `aboutCtaTitle`) and click **Save Changes**, **`diffPatch(initial, current)`** (`src/app/api/apiClient.js`) compares each domain slice against its snapshot.
3. Only the modified keys are sent via `PATCH` to that specific module's endpoint (e.g., `PATCH /api/admin/home/settings`). If nothing changed, no network request is sent.

---

## 4. Complete File & Feature Directory Guide

### Core Plumbing (`src/app/`, `src/config/`, `src/hooks/`)
- **`src/app/api/apiClient.js`**: Central `fetch` wrapper attaching `Authorization: Bearer <token>`, `diffPatch()` helper, media upload (`FormData`), public `get*`, and protected `patch*` / CRUD methods.
- **`src/config/env.js`**: Reads `VITE_API_BASE_URL`.
- **`src/hooks/usePageData.js`**: Per-page data loader + `navigateWithLoader()` tab-switch animation controller.

### Shared Components (`src/components/`)
- **`common/BrandLogo.jsx`**: Renders custom uploaded `logoUrl` or the geometric gradient `CircuitTMark` SVG + `TARUNA TECHNOLOGY` wordmark.
- **`common/IconResolver.jsx`**: Maps stored icon names (`Code2`, `Smartphone`, `Target`, `Zap`, `Globe`, etc.) to `lucide-react` icons.
- **`ui/BackgroundEffects.jsx`**:
  - `ParticleConstellation`: HTML5 Canvas animated glowing dots & connecting lines.
  - `CircuitLines`: Animated SVG circuit-board traces with traveling gradient pulses.
  - `WireframeGlobe`: Slowly rotating wireframe globe SVG.
- **`ui/Reveal.jsx`**:
  - `Reveal`: `IntersectionObserver` scroll-reveal wrapper (fade + slide up).
  - `CountUpText`: Smooth eased number counter for stats and visitor totals.
- **`layout/Navbar.jsx` & `layout/Footer.jsx`**: Shared sticky header (active route pill + gradient CTA) and 4-column footer + floating `Consultation` button.
- **`feedback/PageLoader.jsx`**: Full-screen branded loading overlay.

### Feature Pages (`src/features/`)
- **`home/pages/HomePage.jsx`**: Full-bleed looping Hero `<video>`, rotating expertise badge, About section (`ParticleConstellation`), Why Choose (`01–03`), 4×2 Services grid, Count-up Stats, Countries marquee, Dual-row Associate Partners marquee, Hexagon Support + `WireframeGlobe`, Global Visitor Analytics bars, Testimonials carousel, and Consultation form.
- **`about/pages/AboutPage.jsx`**: About Hero `<video>` + 3-feature glass card, Digital Transformation section, Why Choose cards, 6-country grid, and bottom CTA card.
- **`services/pages/ServicesPage.jsx`**: Services Hero `<video>` + macOS `taruna · performance` live chart card, 3-column Services grid, interactive 6-step **How We Work** process (`01 Discover` → `06 Support`) with pillars & deliverables, and bottom CTA card.
- **`products/pages/ProductsPage.jsx` & `components/RequestDemoModal.jsx`**: Products Hero `<video>` + floating quick-jump pills, Core Software Solutions cards (`Most Popular` badge, 8 Key Features), and the **Request Demo** modal (reused by Education for course applications) with spinner loading state.
- **`education/pages/EducationPage.jsx` & `components/SpotlightCourseCard.jsx`**: Education Hero `<video>` + interactive `taruna-edu v2.0` macOS `Terminal` / `Courses` card, plus 4-column **Featured Courses** using `SpotlightCourseCard` (tracks mouse coordinates `x, y` for a radial glossy spotlight, specular glass sheen, hover lift, and colored shadow).
- **`contact/pages/ContactPage.jsx`**: Contact Hero + 2×2 glowing stat cards, Contact Information + `We Serve Worldwide` flags + `Send Your Message` form, and dark-styled Google Maps `<iframe>` with `Open in Maps` button and office hours.
- **`auth/` & `dashboard/pages/AdminDashboardPage.jsx`**: Protected CMS with tabs for every page, video/logo uploads with live `<video>` previews, `CollectionPanel`, `ProcessStepsEditor`, `ProductsEditor`, `CoursesEditor`, Leads & Demo Requests status management, and password updates.
