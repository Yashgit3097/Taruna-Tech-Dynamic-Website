# Project Overview

## What Is This Application?

**Taruna Technology** is a full-stack **corporate website and real-time Content Management System (CMS)**. It has two main faces:

1. **The Public Website** — A modern, dark-themed, animated multi-page web application where visitors learn about Taruna Technology's IT services, software products, client case studies, training courses, global delivery hubs, blog articles, and open job positions, or submit consultation, demo, and job applications.
2. **The Admin CMS Dashboard (`/admin`)** — A password-protected workspace where an administrator can edit almost every headline, paragraph, background video, logo, service card, product, project, course, blog post, job listing, and legal policy, preview changes live, and manage incoming leads, demo requests, and PDF resumes.

---

## The Two Personas Who Use This App

### 1. A Website Visitor
When a visitor opens `http://localhost:5173/`:
- They see a responsive website with smooth scroll reveals, background hero videos, interactive tabs, and SEO metadata.
- Every piece of text, card, and media URL they see is **fetched dynamically from PostgreSQL** through the Express API—not hardcoded in React components.
- They can submit three kinds of forms:
  - **Free Consultation Requests** (Home & Contact pages)
  - **Product Demo Requests** (Products page)
  - **Career Job Applications with PDF Resume Upload** (Careers page)

### 2. The Administrator
When the admin visits `/admin/login` and signs in (default seeded credentials in `server/src/database/seed.js`: `admin` / `123456`):
- They enter `AdminDashboardPage` (`client/src/features/dashboard/pages/AdminDashboardPage.jsx`).
- They can edit page settings, upload images/videos, add/update/delete items, and see a **Live Visual Preview** (`AdminLivePreview.jsx`) before saving.
- The moment they click **Save**, two things happen automatically:
  1. Only the changed fields are sent to the backend (`diffPatch` on the client + `buildPartialPatch` on the server) and saved in PostgreSQL.
  2. The backend's **Socket.IO real-time middleware** broadcasts a `cms:updated` event to every connected browser tab, so any visitor viewing the live site sees the update without even refreshing!

---

## Core Modules at a Glance

| Domain | Public Route(s) | Backend Module | Purpose |
| :--- | :--- | :--- | :--- |
| **Brand & Nav** | All pages (Navbar/Footer) | `server/src/modules/brand/` | Company name, tagline, logo, nav links, social links |
| **Home** | `/` | `server/src/modules/home/` | Hero, About preview, Why Choose, Stats, Global countries, Partners, Visitor Analytics, Testimonials |
| **About** | `/about` | `server/src/modules/about/` | Company story, mission, digital transformation, CTA |
| **Services** | `/services`, `/services/:slug` | `server/src/modules/services/` | IT services catalog, process phases, service detail pages |
| **Products** | `/products` | `server/src/modules/products/` | ERP, CRM, Billing, and custom software cards |
| **Projects** | `/projects`, `/projects/:slug` | `server/src/modules/projects/` | Client case studies with challenges, solutions, research notes |
| **Education** | `/education`, `/education/:slug` | `server/src/modules/education/` | Training courses catalog, syllabus, and enrollment modal |
| **Global Reach** | `/global` | `server/src/modules/global/` | International delivery hubs, standards, impact stats |
| **Blog** | `/blog`, `/blog/:slug` | `server/src/modules/blog/` | Articles, categories, drafts vs. published posts |
| **Careers** | `/careers` | `server/src/modules/careers/` | Active job listings + gzipped PDF resume intake & 30-day auto-expiry |
| **Contact** | `/contact` | `server/src/modules/contact/` | Phone, email, India & USA offices, map embed, legal policies |
| **Leads & Demos** | Forms on `/`, `/products`, `/contact` | `consultations/`, `demo-requests/` | Customer inquiry tracking (`new`, `contacted`, `closed`) |
| **Auth & Media** | `/admin/login`, `/admin` | `auth/`, `media/` | JWT admin authentication and file upload/replacement |

---

**Previous:** [Master Table of Contents](./README.md) | **Next:** [Technology Stack](./TECHNOLOGY-STACK.md)
