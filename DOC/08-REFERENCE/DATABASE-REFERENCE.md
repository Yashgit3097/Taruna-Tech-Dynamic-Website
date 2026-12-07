# Database Reference

All 26 PostgreSQL tables in `taruna_tech` (`server/src/database/schema/`):

| Table Name | Schema File | Type | Notable Columns / Constraints |
| :--- | :--- | :--- | :--- |
| `admins` | `auth.schema.js` | Collection | `id`, `username` (UNIQUE), `password_hash`, `role` |
| `brand_settings` | `brand.schema.js` | Singleton (`id=1`) | `brand_name`, `logo_url`, `nav_links` (JSONB), `social_links` (JSONB) |
| `home_settings` | `home.schema.js` | Singleton (`id=1`) | Hero fields, `hero_bg_video_url`, `about_features` (JSONB), `support_hexagons` (JSONB), `total_visitors` |
| `why_choose_items` | `home.schema.js` | Collection | `number_label`, `icon`, `title`, `description`, `sort_order` |
| `stats` | `home.schema.js` | Collection | `icon`, `value`, `label`, `sort_order` |
| `countries` | `home.schema.js` | Collection | `name`, `flag_code`, `sort_order` |
| `partners` | `home.schema.js` | Collection | `name`, `logo_url`, `website_url`, `row_group`, `sort_order` |
| `visitor_regions` | `home.schema.js` | Collection | `region`, `visitors_count`, `percentage`, `color`, `sort_order` |
| `testimonials` | `home.schema.js` | Collection | `quote`, `author_name`, `author_role`, `initials`, `rating`, `sort_order` |
| `about_settings` | `about.schema.js` | Singleton (`id=1`) | `about_hero_bg_video_url`, transform & CTA copy |
| `services_settings` | `services.schema.js` | Singleton (`id=1`) | `services_hero_bg_video_url`, `services_process_steps` (JSONB) |
| `services` | `services.schema.js` | Collection | `slug` (UNIQUE), `title`, `description`, `icon`, `color`, `details` (JSONB) |
| `products_settings` | `products.schema.js` | Singleton (`id=1`) | `products_hero_bg_video_url`, hero & CTA copy |
| `products` | `products.schema.js` | Collection | `title`, `badge`, `subtitle`, `features` (JSONB), `sort_order` |
| `projects_settings` | `projects.schema.js` | Singleton (`id=1`) | `projects_hero_bg_video_url`, hero & CTA copy |
| `projects` | `projects.schema.js` | Collection | `slug` (UNIQUE), `client_logo_url`, `cover_image_url`, `technologies` (JSONB), `metrics` (JSONB), `gallery` (JSONB) |
| `education_settings` | `education.schema.js` | Singleton (`id=1`) | `edu_hero_bg_video_url`, spotlight & CTA copy |
| `courses` | `education.schema.js` | Collection | `title`, `duration`, `tags` (JSONB), `details` (JSONB) |
| `global_settings` | `global.schema.js` | Singleton (`id=1`) | `hero_bg_video_url`, `presence_hubs` (JSONB), `global_services` (JSONB), `impact_stats` (JSONB) |
| `blog_settings` | `blog.schema.js` | Singleton (`id=1`) | `blog_hero_bg_video_url`, hero & CTA copy |
| `blog_posts` | `blog.schema.js` | Collection | `slug` (UNIQUE), `cover_image_url`, `tags` (JSONB), `is_published` |
| `contact_settings` | `contact.schema.js` | Singleton (`id=1`) | Office addresses, phones, map URLs, `terms_of_service` (JSONB), `privacy_policy` (JSONB) |
| `consultations` | `leads.schema.js` | Collection | `full_name`, `email`, `phone`, `service`, `message`, `status` |
| `demo_requests` | `leads.schema.js` | Collection | `product_name`, `full_name`, `email`, `phone`, `company_name`, `status` |
| `career_jobs` | `careers.schema.js` | Collection | `title`, `department`, `requirements` (JSONB), `skills` (JSONB), `is_active` |
| `career_applications` | `careers.schema.js` | Collection | `job_id`, `resume_path`, `is_compressed`, `status`, `reviewed_at`, `resume_expires_at`, `resume_deleted_at` |

---

**Previous:** [API Reference](./API-REFERENCE.md) | **Next:** [Architecture Diagrams](./ARCHITECTURE-DIAGRAMS.md)
