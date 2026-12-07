# Read Data Flow

Your application has two distinct Read patterns: **Public Page Reads** and **Admin Tab Reads**.

---

## 1. Public Page Reads (`usePageData`)

When a visitor opens `/blog`:
1. `BlogPage.jsx` calls `usePageData(api.getBlog)` (`client/src/hooks/usePageData.js`).
2. TanStack Query checks its cache for `['page', 'blog']`, `['page', 'brand']`, and `['page', 'contact']`.
3. For any cache miss or stale key, `apiClient.js` sends `GET /api/blog`.
4. `blogRoutes.js` → `blogController.get` → `blogService.getPublicPageData` → `blogRepository.getPublicPosts()` fetches only rows where `is_published = true`, ordered by `publishedAt` / `id`.
5. Note: On `/admin` (`GET /api/admin/blog`), `blogRepository.getAllPosts()` returns **both** drafts and published posts!

---

## 2. Admin Tab Reads (`useAdminTabData`)

When the admin clicks the `projects` tab in `AdminDashboardPage.jsx`:
1. `useAdminTabData('projects')` (`client/src/features/dashboard/hooks/useAdminData.js`) checks `TAB_TO_DOMAINS['projects']` → `['projects']`.
2. Only `projectsQ` (`enabled: true`) fires `GET /api/admin/projects` with `Authorization: Bearer <token>`.
3. While fetching initially, `isTabInitialLoading` is `true` and `AdminSkeleton` renders. If it fails, `tabError` triggers `AdminErrorCard` with a Retry button.
4. Once loaded, `snapshots.projects` and `content.projects` populate both the form fields and `AdminLivePreview`.

---

**Previous:** [Create Data Flow](./CREATE-DATA-FLOW.md) | **Next:** [Update Data Flow](./UPDATE-DATA-FLOW.md)
