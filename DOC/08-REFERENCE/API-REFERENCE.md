# API Reference

All endpoints are mounted under `/api` in `server/src/app.js` (except `/uploads/*` static files). Protected routes require `Authorization: Bearer <token>` via `requireAuth`.

---

## System & Auth
| Method | Endpoint | Auth | Module |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | `app.js` |
| `POST` | `/api/auth/login` | Public | `authRoutes.js` |
| `GET` | `/api/auth/me` | Admin | `authRoutes.js` |
| `POST` | `/api/auth/change-password` | Admin | `authRoutes.js` |
| `POST` | `/api/admin/upload` | Admin | `mediaRoutes.js` |

## Public Page Reads
| Method | Endpoint | Module |
| :--- | :--- | :--- |
| `GET` | `/api/brand` | `brandRoutes.js` |
| `GET` | `/api/home` | `homeRoutes.js` |
| `GET` | `/api/about` | `aboutRoutes.js` |
| `GET` | `/api/services`, `/api/services/:slug` | `servicesRoutes.js` |
| `GET` | `/api/products` | `productsRoutes.js` |
| `GET` | `/api/projects`, `/api/projects/:slug` | `projectsRoutes.js` |
| `GET` | `/api/education` | `educationRoutes.js` |
| `GET` | `/api/global` | `globalRoutes.js` |
| `GET` | `/api/blog`, `/api/blog/:slug` | `blogRoutes.js` |
| `GET` | `/api/contact` | `contactRoutes.js` |
| `GET` | `/api/careers` | `careersRoutes.js` |

## Public Submissions
| Method | Endpoint | Notes | Module |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/consultations` | Contact/consultation lead | `consultationRoutes.js` |
| `POST` | `/api/demo-requests` | Product demo inquiry | `demoRequestRoutes.js` |
| `POST` | `/api/careers/apply` | `multipart/form-data` (`resume` PDF) | `careersRoutes.js` |

## Admin Settings (`PATCH` Partial Updates)
- `PATCH /api/admin/brand` (`brandRoutes.js`)
- `PATCH /api/admin/home/settings` (`homeRoutes.js`)
- `PATCH /api/admin/about` (`aboutRoutes.js`)
- `PATCH /api/admin/services/settings` (`servicesRoutes.js`)
- `PATCH /api/admin/products/settings` (`productsRoutes.js`)
- `PATCH /api/admin/projects/settings` (`projectsRoutes.js`)
- `PATCH /api/admin/education/settings` (`educationRoutes.js`)
- `PATCH /api/admin/global` (`globalRoutes.js`)
- `PATCH /api/admin/blog/settings` (`blogRoutes.js`)
- `PATCH /api/admin/contact` (`contactRoutes.js`)

## Admin Collections & Inquiries
- **Home Collections** (`why-choose`, `stats`, `countries`, `partners`, `visitor-regions`, `testimonials`): `POST /api/admin/home/:collection`, `PUT /api/admin/home/:collection/:id`, `DELETE /api/admin/home/:collection/:id`
- **Services**: `POST /api/admin/services`, `PUT /api/admin/services/:id`, `DELETE /api/admin/services/:id`
- **Products**: `POST /api/admin/products`, `PUT /api/admin/products/:id`, `DELETE /api/admin/products/:id`
- **Projects**: `GET /api/admin/projects`, `POST /api/admin/projects`, `PUT /api/admin/projects/:id`, `DELETE /api/admin/projects/:id`
- **Courses**: `POST /api/admin/courses`, `PUT /api/admin/courses/:id`, `DELETE /api/admin/courses/:id`
- **Blog**: `GET /api/admin/blog`, `POST /api/admin/blog`, `PUT /api/admin/blog/:id`, `DELETE /api/admin/blog/:id`
- **Careers Jobs**: `GET /api/admin/careers`, `POST /api/admin/careers/jobs`, `PUT /api/admin/careers/jobs/:id`, `DELETE /api/admin/careers/jobs/:id`
- **Careers Applications**: `PATCH /api/admin/careers/applications/:id`, `GET /api/admin/careers/applications/:id/resume`, `DELETE /api/admin/careers/applications/:id/resume`, `DELETE /api/admin/careers/applications/:id`
- **Consultations**: `GET /api/admin/consultations`, `PATCH /api/admin/consultations/:id`, `DELETE /api/admin/consultations/:id`
- **Demo Requests**: `GET /api/admin/demo-requests`, `PATCH /api/admin/demo-requests/:id`, `DELETE /api/admin/demo-requests/:id`

---

**Previous:** [Chapter 8 Overview](./README.md) | **Next:** [Database Reference](./DATABASE-REFERENCE.md)
