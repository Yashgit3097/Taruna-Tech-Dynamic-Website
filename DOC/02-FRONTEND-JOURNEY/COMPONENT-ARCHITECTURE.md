# Component Architecture

Every page in `client/src/` is assembled from small, focused components.

---

## 1. Layout & Shared Components (`client/src/components/`)

- **`Navbar` (`components/layout/Navbar.jsx`)**: Receives `settings={brand}` and `onNavigate={navigateWithLoader}`. Renders `<BrandLogo />`, dynamic `navLinks` from `brand_settings`, and the `navCtaLabel` button.
- **`Footer` (`components/layout/Footer.jsx`)**: Displays company addresses (India & USA), dynamic `footerServices`, social links, and triggers `<LegalModal />` for Terms of Service and Privacy Policy (falling back to `client/src/data/legalDefaults.js`).
- **`BrandLogo` (`components/common/BrandLogo.jsx`)**: Renders the uploaded `logoUrl` if present, or falls back to the custom SVG circuit logo.
- **`IconResolver` (`components/common/IconResolver.jsx`)**: Maps string icon names stored in PostgreSQL (like `'Code2'`, `'Award'`, `'Globe'`) to `lucide-react` icon components.
- **`SeoHead` (`components/common/SeoHead.jsx`)**: Dynamically updates `document.title`, meta description, canonical URL, and `robots` (`noindex` on `/admin` and `/admin/login`).
- **`Reveal` (`components/ui/Reveal.jsx`)**: Uses `IntersectionObserver` to animate elements into view on scroll, and animates numeric counters (e.g., `1,250+`).

---

## 2. Interactive Modals (`components/feedback/` & Feature Modals)

- **`ConsultationModal`** (`components/feedback/ConsultationModal.jsx`): Submits consultation leads to `POST /api/consultations`.
- **`RequestDemoModal`** (`features/products/components/RequestDemoModal.jsx`): Submits product demo requests to `POST /api/demo-requests`.
- **`CourseEnrollmentModal`** (`features/education/components/CourseEnrollmentModal.jsx`): Handles course enrollment inquiries.
- **`CareerApplyModal`** (`features/careers/components/CareerApplyModal.jsx`): Uploads a candidate's PDF resume (`multipart/form-data`) to `POST /api/careers/apply`.

---

## 3. Admin Dashboard Architecture (`client/src/features/dashboard/`)

`AdminDashboardPage.jsx` orchestrates 11 specialized components:
- **`AdminOverview.jsx`**: Summary cards and quick-navigation guide.
- **`AdminSearchBar.jsx`**: `Ctrl+K` / `Cmd+K` global search across projects, blog posts, products, services, leads, and sections.
- **`AdminSectionBanner.jsx`**: Shows *where* the current tab updates on the live site + **Show/Hide Preview** toggle.
- **`AdminLivePreview.jsx`**: Real-time mini-browser preview of the active tab (`hero`, `about`, `services`, `products`, `projects`, `education`, `global-page`, `blog`, `why-stats`, `global`, `analytics`, `testimonials`, `contact`).
- **`AdminFormUI.jsx`**: Reusable `Field`, `TextArea`, `FormSection`, `MediaUploadField`, `AdminSkeleton`, `AdminErrorCard`, `CollectionPanel`, `ProductsEditor`, and `ProcessStepsEditor`.
- **Domain Editors**: `BlogPostsEditor.jsx`, `ProjectsEditor.jsx`, `CoursesEditor.jsx`, `CareersEditor.jsx`, `GlobalReachEditor.jsx`, and `LegalPoliciesEditor.jsx`.

---

## Component Hierarchy Diagram

```mermaid
flowchart TD
    App["App.jsx"] --> AppRouter["AppRouter (router/index.jsx)"]
    AppRouter --> Public["Public Pages (HomePage, ServicesPage, ...)"]
    AppRouter --> Guard["ProtectedRoute"] --> Admin["AdminDashboardPage"]

    Public --> Navbar["Navbar + BrandLogo"]
    Public --> Seo["SeoHead"]
    Public --> Reveal["Reveal + IconResolver"]
    Public --> Modals["Consultation / Demo / CareerApply Modals"]
    Public --> Footer["Footer + LegalModal"]

    Admin --> Search["AdminSearchBar"]
    Admin --> Banner["AdminSectionBanner"]
    Admin --> Editors["FormSections + CollectionPanel + Domain Editors"]
    Admin --> Preview["AdminLivePreview"]
```

---

**Previous:** [Routing and Page Flow](./ROUTING-AND-PAGE-FLOW.md) | **Next:** [State Management](./STATE-MANAGEMENT.md)
