# Project Folder Structure

Knowing where a file lives tells you immediately **what job it does**. Here is the exact map of your repository.

---

## Root Directory (`Taruna Tech/`)

```text
Taruna Tech/
├── package.json        # Root scripts ("dev" runs client + server via concurrently)
├── .env.example        # Root env reference
├── README.md           # Project README
├── client/             # React 19 + Vite frontend
├── server/             # Express 5 + Drizzle + PostgreSQL + Socket.IO backend
└── DOC/                # This learning documentation
```

---

## Frontend Structure (`client/src/`)

The frontend uses a **feature-based architecture**: shared plumbing lives in `app/` and `components/`, while each website page/feature owns its own folder inside `features/`.

```text
client/src/
├── main.jsx                    # Entry point: mounts <App /> into #root
├── App.jsx                     # Wraps app in QueryClientProvider + RealtimeBridge
├── index.css                   # Tailwind v4 + custom classes (glass-card, btn-gradient)
├── config/
│   └── env.js                  # Resolves apiBaseUrl (localhost:5000 vs prod origin)
├── app/
│   ├── api/apiClient.js        # All fetch() calls, JWT token helpers, diffPatch()
│   ├── query/queryClient.js    # TanStack QueryClient global defaults
│   └── realtime/socketClient.js# Socket.IO connection + useRealtimeSync() hook
├── router/
│   └── index.jsx               # BrowserRouter + lazy() routes + ProtectedRoute
├── hooks/
│   └── usePageData.js          # Fetches page + brand + contact + scroll navigation
├── data/
│   └── legalDefaults.js        # Fallback Terms of Service & Privacy Policy content
├── components/
│   ├── common/                 # BrandLogo, IconResolver, SeoHead, ServicesGrid
│   ├── feedback/               # ConsultationModal, LegalModal, PageLoader
│   ├── layout/                 # Navbar, Footer
│   └── ui/                     # BackgroundEffects, Reveal
└── features/
    ├── about/pages/AboutPage.jsx
    ├── auth/                   # AdminLoginPage.jsx, ProtectedRoute.jsx
    ├── blog/                   # BlogPage.jsx, BlogPostPage.jsx, BlogContentRenderer.jsx
    ├── careers/                # CareersPage.jsx, CareerApplyModal.jsx
    ├── contact/                # ContactPage.jsx
    ├── dashboard/              # AdminDashboardPage.jsx, useAdminData.js, 11 admin components
    ├── education/              # EducationPage.jsx, CourseDetailPage.jsx, modals/cards
    ├── global/                 # GlobalReachPage.jsx
    ├── home/                   # HomePage.jsx
    ├── products/               # ProductsPage.jsx, RequestDemoModal.jsx
    ├── projects/               # ProjectsPage.jsx, ProjectDetailPage.jsx
    └── services/               # ServicesPage.jsx, ServiceDetailPage.jsx
```

---

## Backend Structure (`server/src/`)

The backend uses a **modular 4-layer architecture** (`routes → controller → service → repository`) alongside shared infrastructure in `common/`, `config/`, `database/`, and `realtime/`.

```text
server/src/
├── server.js                   # Startup: seed DB, cleanup job, HTTP + Socket.IO listen
├── app.js                      # Express app: CORS, JSON, realtimeSyncMiddleware, routes
├── config/
│   ├── env.js                  # Reads PORT, DATABASE_URL, JWT_SECRET, CLIENT_URL
│   └── cors.js                 # Origin allowlist for localhost & CLIENT_URL
├── common/
│   ├── auth/jwt.js             # signToken() & verifyToken() (7-day expiry)
│   ├── errors/AppError.js      # Custom AppError class & global errorHandler()
│   ├── middleware/
│   │   ├── authMiddleware.js   # requireAuth() checks Bearer JWT
│   │   └── uploadMiddleware.js # Multer disk (uploads/) & memory PDF (10MB)
│   └── utils/patchHelper.js    # buildPartialPatch() whitelist for PATCH requests
├── database/
│   ├── db.js                   # pg.Pool + Drizzle ORM instance
│   ├── ensureDb.js             # Creates database if missing
│   ├── resetDb.js              # Drops & recreates public schema
│   ├── seed.js                 # Seeds admin + all default CMS content
│   └── schema/                 # 13 Drizzle schema files (26 PostgreSQL tables)
├── realtime/
│   └── socket.js               # initSocket(), emitContentUpdate(), realtimeSyncMiddleware
└── modules/                    # 15 domain modules:
    ├── about/                  ├── global/
    ├── auth/                   ├── home/
    ├── blog/                   ├── media/
    ├── brand/                  ├── products/
    ├── careers/                ├── projects/
    ├── consultations/          └── services/
    ├── contact/
    └── demo-requests/
```

---

**Previous:** [Complete System Architecture](./COMPLETE-SYSTEM-ARCHITECTURE.md) | **Next:** [Application Data Flow](./APPLICATION-DATA-FLOW.md)
