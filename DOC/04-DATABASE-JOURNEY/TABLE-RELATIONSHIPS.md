# Table Relationships

Unlike traditional e-commerce apps with deep foreign-key trees, a CMS database is organized around **two clean table patterns**:

1. **Singleton Settings Tables (`id = 1`)**: `brand_settings`, `home_settings`, `about_settings`, `services_settings`, `products_settings`, `projects_settings`, `education_settings`, `global_settings`, `blog_settings`, `contact_settings`. Each holds exactly one row (`id = 1`) representing a page or global section's configuration.
2. **Collection Tables (`serial id`)**: `services`, `products`, `projects`, `courses`, `blog_posts`, `why_choose_items`, `stats`, `countries`, `partners`, `visitor_regions`, `testimonials`, `career_jobs`, `career_applications`, `consultations`, `demo_requests`, `admins`.

---

## Logical Relationships & Unique Constraints

While no SQL `FOREIGN KEY` constraints are enforced in Drizzle schemas (allowing flexible independent editing/deleting), the following logical links and unique indexes exist:

- `career_applications.job_id` → logically references `career_jobs.id` (nullable `integer`, allowing general/spontaneous applications).
- **Unique Indexes**:
  - `admins.username` (unique)
  - `services.slug` (unique)
  - `projects.slug` (unique)
  - `blog_posts.slug` (unique)

---

## Entity-Relationship Diagram (Mermaid)

```mermaid
erDiagram
    CAREER_JOBS ||--o{ CAREER_APPLICATIONS : "job_id (logical)"
    CAREER_JOBS {
        serial id PK
        text title
        text department
        boolean is_active
    }
    CAREER_APPLICATIONS {
        serial id PK
        integer job_id
        text full_name
        text resume_path
        boolean is_compressed
        text status
        timestamp resume_expires_at
    }
    ADMINS {
        serial id PK
        text username UK
        text password_hash
        text role
    }
    HOME_SETTINGS {
        integer id PK
        text hero_title_line1
        integer total_visitors
        jsonb support_hexagons
    }
    SERVICES {
        serial id PK
        text slug UK
        text title
        jsonb details
    }
    PROJECTS {
        serial id PK
        text slug UK
        text title
        jsonb technologies
    }
    BLOG_POSTS {
        serial id PK
        text slug UK
        text title
        boolean is_published
    }
    CONSULTATIONS {
        serial id PK
        text full_name
        text status
    }
    DEMO_REQUESTS {
        serial id PK
        text product_name
        text status
    }
```

---

**Previous:** [Schema and Models](./SCHEMA-AND-MODELS.md) | **Next:** [Queries and CRUD Operations](./QUERIES-AND-CRUD-OPERATIONS.md)
