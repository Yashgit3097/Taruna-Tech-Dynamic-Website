# Schema and Models

All 26 PostgreSQL tables are exported from `server/src/database/schema/index.js`, grouped across 13 schema files by domain.

---

## Schema File Inventory

1. **`auth.schema.js`**: `admins` (`id`, `username` unique, `passwordHash`, `role`, `createdAt`).
2. **`brand.schema.js`**: `brand_settings` (singleton `id = 1` for logo, brand name, `navLinks` JSONB, footer copy, `socialLinks` JSONB).
3. **`home.schema.js`**:
   - `home_settings` (singleton `id = 1` for hero, about preview, stats/global/partners/analytics/testimonials/consultation headings, `aboutFeatures` JSONB, `supportHexagons` JSONB).
   - `why_choose_items`, `stats`, `countries`, `partners`, `visitor_regions`, `testimonials`.
4. **`about.schema.js`**: `about_settings` (singleton `id = 1`).
5. **`services.schema.js`**: `services_settings` (singleton `id = 1`, includes `servicesProcessSteps` JSONB) and `services` (with `slug` unique, `details` JSONB).
6. **`products.schema.js`**: `products_settings` (singleton `id = 1`) and `products` (`features` JSONB).
7. **`projects.schema.js`**: `projects_settings` (singleton `id = 1`) and `projects` (`slug` unique, `technologies`, `metrics`, `deliverables`, `gallery` JSONB).
8. **`education.schema.js`**: `education_settings` (singleton `id = 1`) and `courses` (`tags`, `details` JSONB).
9. **`global.schema.js`**: `global_settings` (singleton `id = 1` with `heroPills`, `presenceHubs`, `globalServices`, `globalStandards`, `impactStats`, `partnerPillars`, `ctaPills` JSONB).
10. **`blog.schema.js`**: `blog_settings` (singleton `id = 1`) and `blog_posts` (`slug` unique, `tags` JSONB, `isPublished` boolean).
11. **`contact.schema.js`**: `contact_settings` (singleton `id = 1`, includes `termsOfService` & `privacyPolicy` JSONB).
12. **`leads.schema.js`**: `consultations` and `demo_requests` (lead tracking with `status: 'new' | 'contacted' | 'closed'`).
13. **`careers.schema.js`**: `career_jobs` (`requirements`, `skills` JSONB) and `career_applications` (resume metadata, compression stats, `reviewedAt`, `resumeExpiresAt`, `resumeDeletedAt`).

> For every table's column list, see [Database Reference](../08-REFERENCE/DATABASE-REFERENCE.md).

---

**Previous:** [Database Connection](./DATABASE-CONNECTION.md) | **Next:** [Table Relationships](./TABLE-RELATIONSHIPS.md)
