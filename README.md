# Taruna Technology — Dynamic Web Platform & Admin CMS

A full-stack JavaScript application built with **React 19 + Vite + Tailwind CSS v4 + TanStack Query + Socket.IO** on the frontend and **Node.js + Express 5 + Drizzle ORM + PostgreSQL + Socket.IO** on the backend. Every public page—Home, About, Services, Products, Projects, Education, Careers, Global Reach, Blog, and Contact/Footer—is dynamically managed from a JWT-protected Admin Panel with live preview and real-time cache synchronization.

---

## Tech Stack

- **Frontend (`client/`):** React 19, Vite 8, Tailwind CSS v4, React Router v7, TanStack Query v5, Socket.IO Client, Lucide React, Oxlint
- **Backend (`server/`):** Node.js (ESM), Express 5, Drizzle ORM, PostgreSQL (`pg`), Socket.IO, JWT (`jsonwebtoken`), `bcryptjs`, Multer

---

## Project Folder Structure

```text
Taruna Tech/
├── client/                                  # Frontend (React + Vite + Tailwind CSS)
│   ├── public/                              # Static assets, robots.txt, sitemap.xml
│   ├── src/
│   │   ├── app/
│   │   │   ├── api/apiClient.js             # Fetch client, JWT token helpers, diffPatch & API methods
│   │   │   ├── query/queryClient.js         # TanStack Query client configuration
│   │   │   └── realtime/socketClient.js     # Socket.IO real-time cache invalidation hook
│   │   ├── assets/                          # Local images & SVGs
│   │   ├── components/
│   │   │   ├── common/                      # BrandLogo, IconResolver, SeoHead, ServicesGrid, TechWheelCarousel
│   │   │   ├── feedback/                    # ConsultationModal, InitialConsultationModal, LegalModal, PageLoader
│   │   │   ├── layout/                      # Navbar, Footer
│   │   │   └── ui/                          # BackgroundEffects, Reveal
│   │   ├── config/env.js                    # Vite environment config
│   │   ├── constants/                       # Shared frontend constants
│   │   ├── data/
│   │   │   ├── fallbackData.js              # Offline/error fallback CMS data
│   │   │   └── legalDefaults.js             # Default Privacy Policy & Terms content
│   │   ├── features/
│   │   │   ├── about/pages/                 # AboutPage
│   │   │   ├── auth/                        # ProtectedRoute, AdminLoginPage
│   │   │   ├── blog/                        # BlogContentRenderer, BlogPage, BlogPostPage
│   │   │   ├── careers/                     # CareerApplyModal, CareersPage
│   │   │   ├── contact/pages/               # ContactPage
│   │   │   ├── dashboard/                   # AdminDashboardPage, useAdminData & section editors/preview
│   │   │   ├── education/                   # EducationPage, CourseDetailPage, CourseEnrollmentModal
│   │   │   ├── global/pages/                # GlobalReachPage
│   │   │   ├── home/pages/                  # HomePage
│   │   │   ├── products/                    # ProductsPage, ProductDemoModal
│   │   │   ├── projects/                    # ProjectsPage, ProjectDetailPage
│   │   │   └── services/                    # ServicesPage, ServiceDetailPage
│   │   ├── hooks/usePageData.js             # Shared page data + brand/contact query hook
│   │   ├── router/index.jsx                 # Lazy-loaded React Router routes & InitialConsultationModal
│   │   ├── utils/                           # Media URL & formatting helpers
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── .oxlintrc.json
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/                                  # Backend (Node.js + Express + Drizzle ORM)
│   ├── drizzle/migrations/                  # Drizzle SQL migrations & meta snapshots
│   ├── uploads/                             # Uploaded videos, images & resumes served at /uploads
│   ├── src/
│   │   ├── common/
│   │   │   ├── auth/jwt.js                  # JWT sign & verify helpers
│   │   │   ├── errors/AppError.js           # AppError class & Express error handler
│   │   │   ├── middleware/                  # authMiddleware.js, uploadMiddleware.js
│   │   │   └── utils/patchHelper.js         # Partial PATCH payload builder
│   │   ├── config/
│   │   │   ├── env.js                       # Environment variables loader
│   │   │   └── cors.js                      # CORS policy
│   │   ├── database/
│   │   │   ├── schema/                      # Modular Drizzle schemas (auth, brand, home, about, services,
│   │   │   │                                # products, projects, education, global, blog, careers, contact, leads)
│   │   │   ├── db.js                        # PostgreSQL pool & Drizzle instance
│   │   │   ├── ensureDb.js                  # Creates database if missing
│   │   │   └── seed.js                      # Default admin & initial CMS content seeding
│   │   ├── modules/                         # Domain-driven API modules (controller/service/repository/routes)
│   │   │   ├── about/
│   │   │   ├── auth/
│   │   │   ├── blog/
│   │   │   ├── brand/
│   │   │   ├── careers/
│   │   │   ├── consultations/
│   │   │   ├── contact/
│   │   │   ├── demo-requests/
│   │   │   ├── education/
│   │   │   ├── global/
│   │   │   ├── home/
│   │   │   ├── media/
│   │   │   ├── products/
│   │   │   ├── projects/
│   │   │   ├── seo/
│   │   │   └── services/
│   │   ├── realtime/socket.js               # Socket.IO server & live update emitter
│   │   ├── app.js                           # Express app, /uploads static serving & route mounting
│   │   └── server.js                        # HTTP + Socket.IO entry point & DB seeding
│   ├── drizzle.config.js
│   ├── .env.example
│   └── package.json
│
├── DOC/                                     # Project architecture, API, DB & onboarding documentation
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## Public & Admin Routes

- **Public Pages:** `/`, `/about`, `/services`, `/services/:slug`, `/products`, `/projects`, `/projects/:slug`, `/education`, `/education/:slug`, `/careers`, `/global`, `/blog`, `/blog/:slug`, `/contact`
- **Admin Routes:** `/admin/login`, `/admin` (JWT-protected)

---

## Setup & Running Locally

### 1. Configure Environment Variables
Ensure PostgreSQL is running locally and create `server/.env` (see `server/.env.example`):
```env
PORT=5000
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/taruna_tech
JWT_SECRET=taruna_tech_super_secret_jwt_key_2026
CLIENT_URL=http://localhost:5173
```

### 2. Install Dependencies & Initialize Database
```powershell
npm --prefix server install
npm --prefix client install
npm run db:ensure
npm run db:push
```

### 3. Start Backend & Frontend
In two terminals from the project root:
```powershell
# Terminal 1: Backend (auto-seeds default admin & initial content on startup)
npm run dev:server
```
```powershell
# Terminal 2: Frontend
npm run dev:client
```

### 4. Build & Lint
```powershell
npm run build:client
npm --prefix client run lint
```

---

## Admin Panel Access
- **URL:** `http://localhost:5173/admin/login` (redirects to `/admin` after login)
- **Default Username:** `admin`
- **Default Password:** `123456`

From the Admin Panel you can manage brand identity & logos, Hero media/headlines, About, Services, Products, Projects & Case Studies, Education courses, Global Reach, Blog posts, Careers & resumes, Why Choose pillars, Stats, Partners, Visitor Analytics, Testimonials, Contact & Footer details (including LinkedIn, Instagram, and Facebook URLs and Legal Policies), Consultation Leads, Demo Requests, and Admin password security.

For deeper architecture, database, and API reference, see the guides in [`DOC/`](./DOC).
