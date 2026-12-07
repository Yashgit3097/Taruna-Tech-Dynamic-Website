# Create Data Flow

Let's trace two real Create flows in your application: an admin adding a product, and a candidate applying for a job with a PDF resume.

---

## Flow A: Admin Creates a Software Product

1. **Click**: In `AdminDashboardPage.jsx` (`products` tab), the admin clicks **Add Product** inside `ProductsEditor` (`AdminFormUI.jsx`).
2. **API Call**: Calls `handleCreate('products', defaultPayload)` → `api.createProduct(payload)` → `POST /api/admin/products` with Bearer JWT.
3. **Backend**:
   - `requireAuth` verifies the JWT.
   - `productsController.create` → `productsService.create` → `productsRepository.create` (`db.insert(products).values(payload).returning()`).
   - Express returns `201 Created` with the new product row.
4. **Realtime + Cache Refresh**:
   - `realtimeSyncMiddleware` emits `cms:updated` (`domain: 'products'`).
   - `invalidateDomain('products')` + `useRealtimeSync` invalidate `['admin', 'products']` and `['page', 'products']`.
   - Both the Admin Dashboard list and any open `/products` tab immediately display the new product!

---

## Flow B: Visitor Submits a Job Application (`POST /api/careers/apply`)

1. **Modal**: On `/careers` (`CareersPage.jsx`), a visitor opens `CareerApplyModal.jsx`, fills in their details, attaches a PDF resume, and clicks Submit.
2. **Multipart Upload**: `FormData` is posted to `POST /api/careers/apply`.
3. **Multer & Validation**:
   - `uploadResumePdf` (`uploadMiddleware.js`) buffers the file in memory (max 10 MB, `.pdf` check).
   - `careersService.submitApplication` checks the `%PDF-` magic header, compresses the buffer with `zlib.gzip`, writes `.pdf.gz` to `server/uploads/resume/`, and inserts the metadata row into `career_applications` in PostgreSQL.

---

**Previous:** [Login and Authentication Flow](./LOGIN-AND-REGISTRATION-FLOW.md) | **Next:** [Read Data Flow](./READ-DATA-FLOW.md)
