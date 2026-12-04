# Taruna Technology — Dynamic Web Platform & Admin CMS

A full-stack JavaScript application built with **React + Vite + Tailwind CSS** on the frontend and **Node.js + Express + Drizzle ORM + PostgreSQL** on the backend. Every section of the landing page—including the Hero background video, brand logo, services, stats, countries, partners, visitor analytics, testimonials, and contact details—is dynamically managed from a JWT-protected Admin Panel.

---

## Project Folder Structure

```text
Taruna Tech/
├── client/                              # Frontend (React + Vite + Tailwind CSS)
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   │   └── api/
│   │   │       └── apiClient.js         # Fetch client, JWT token helpers & API methods
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── BrandLogo.jsx        # Circuit T logo & dynamic brand header
│   │   │   │   └── IconResolver.jsx     # Dynamic Lucide icon mapper
│   │   │   ├── ui/
│   │   │   │   ├── BackgroundEffects.jsx# Particle constellation, circuit lines & globe
│   │   │   │   └── Reveal.jsx           # Scroll reveal & animated count-up numbers
│   │   │   └── layout/
│   │   ├── config/
│   │   │   └── env.js                   # Vite environment config
│   │   ├── constants/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   │   ├── components/
│   │   │   │   │   └── ProtectedRoute.jsx
│   │   │   │   └── pages/
│   │   │   │       └── AdminLoginPage.jsx
│   │   │   ├── dashboard/
│   │   │   │   └── pages/
│   │   │   │       └── AdminDashboardPage.jsx
│   │   │   └── home/
│   │   │       └── pages/
│   │   │           └── HomePage.jsx
│   │   ├── hooks/
│   │   ├── router/
│   │   │   └── index.jsx                # React Router configuration
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts / vite.config.js
│
├── server/                              # Backend (Node.js + Express + Drizzle ORM)
│   ├── src/
│   │   ├── config/
│   │   │   ├── env.js                   # Environment variables loader
│   │   │   └── cors.js                  # CORS policy
│   │   ├── common/
│   │   │   ├── auth/
│   │   │   │   └── jwt.js               # JWT sign & verify helpers
│   │   │   ├── errors/
│   │   │   │   └── AppError.js          # AppError class & Express error handler
│   │   │   └── middleware/
│   │   │       ├── authMiddleware.js    # Protected route JWT guard
│   │   │       └── uploadMiddleware.js  # Multer media upload (video/images)
│   │   ├── database/
│   │   │   ├── schema/
│   │   │   │   └── index.js             # Drizzle PostgreSQL schema tables
│   │   │   ├── db.js                    # PostgreSQL pool & Drizzle instance
│   │   │   ├── ensureDb.js              # Creates database if missing
│   │   │   └── seed.js                  # Default admin & initial page content
│   │   ├── modules/
│   │   │   ├── auth/                    # Admin login, session check, password change
│   │   │   │   ├── controllers/
│   │   │   │   ├── repositories/
│   │   │   │   ├── routes/
│   │   │   │   └── services/
│   │   │   ├── consultations/           # Public quote form & admin lead management
│   │   │   │   ├── controllers/
│   │   │   │   ├── repositories/
│   │   │   │   ├── routes/
│   │   │   │   └── services/
│   │   │   └── content/                 # Dynamic CMS settings, media upload & CRUD
│   │   │       ├── controllers/
│   │   │       ├── repositories/
│   │   │       ├── routes/
│   │   │       └── services/
│   │   ├── app.js                       # Express app & route mounting
│   │   └── server.js                    # Entry point & DB seeding
│   ├── drizzle/
│   │   └── migrations/
│   ├── uploads/                         # Uploaded videos & images served at /uploads
│   ├── drizzle.config.js
│   ├── .env
│   ├── .env.example
│   └── package.json
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## Setup & Running Locally

### 1. Configure PostgreSQL
Ensure PostgreSQL is running locally (pgAdmin) and set your password in `server/.env`:
```env
PORT=5000
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/taruna_tech
JWT_SECRET=taruna_tech_super_secret_jwt_key_2026
CLIENT_URL=http://localhost:5173
```

### 2. Initialize Database & Push Schema
```powershell
npm run db:ensure
npm run db:push
```

### 3. Start Backend & Frontend
In two terminals from the project root:
```powershell
# Terminal 1: Backend (auto-seeds default admin & content on startup)
npm run dev:server
```
```powershell
# Terminal 2: Frontend
npm run dev:client
```

---

## Admin Panel Access
- **URL:** `http://localhost:5173/admin/login` (protected `/admin` route)
- **Default Username:** `admin`
- **Default Password:** `123456`

From the Admin Panel you can upload or link the Hero Background Video, customize the logo, edit every section's text, add/edit/delete Services, Why Choose cards, Stats, Countries, Associate Partners, Visitor Analytics, Testimonials, manage Consultation Leads, and update your Admin password.
