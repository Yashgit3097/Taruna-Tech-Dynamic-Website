# How to Read This Codebase

When opening a full-stack repo for the first time, never start with a 900-line UI file! Follow this **outside-in** reading strategy:

1. **Read the Map First**:
   - `client/src/router/index.jsx` (shows every page URL)
   - `server/src/app.js` (shows every API router and middleware)
2. **Trace One Simple Feature End-to-End** (e.g., `about` or `products`):
   - Frontend: `client/src/features/products/pages/ProductsPage.jsx` → `client/src/hooks/usePageData.js` → `client/src/app/api/apiClient.js`
   - Backend: `productsRoutes.js` → `productsController.js` → `productsService.js` → `productsRepository.js` → `products.schema.js`
3. **Read the Shared Plumbing**:
   - `client/src/app/realtime/socketClient.js` & `server/src/realtime/socket.js`
   - `server/src/common/middleware/authMiddleware.js` & `server/src/common/errors/AppError.js`
4. **Save the Admin CMS for Last**:
   - `client/src/features/dashboard/hooks/useAdminData.js`
   - `client/src/features/dashboard/pages/AdminDashboardPage.jsx`
   - `client/src/features/dashboard/components/AdminFormUI.jsx` & `AdminLivePreview.jsx`

---

**Previous:** [Chapter 7 Overview](./README.md) | **Next:** [Important Files to Understand](./IMPORTANT-FILES-TO-UNDERSTAND.md)
