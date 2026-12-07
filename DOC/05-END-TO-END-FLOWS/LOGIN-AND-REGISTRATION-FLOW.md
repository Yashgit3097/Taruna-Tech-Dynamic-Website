# Login and Authentication Flow

> **Note:** This application has **no public user registration**. It uses a single seeded administrator account (`admins` table, seeded in `server/src/database/seed.js`) with a **Change Password** flow inside the Admin Dashboard.

---

## Story: Signing In at `/admin/login`

1. **User Interaction (`AdminLoginPage.jsx`)**: The admin enters username and password and clicks **Sign In**.
2. **API Call (`apiClient.js`)**: `handleSubmit` calls `api.login(username, password)` → `POST /api/auth/login`.
3. **Backend Route & Service (`server/src/modules/auth/`)**:
   - `authRoutes.js` calls `authController.login` → `authService.login`.
   - `authRepository.findByUsername(username.trim())` queries `SELECT * FROM admins WHERE username = $1 LIMIT 1`.
   - `bcrypt.compare(password, admin.passwordHash)` verifies the password.
   - `signToken({ id, username, role })` (`server/src/common/auth/jwt.js`) creates a 7-day JWT.
4. **Token Storage & Navigation**:
   - `AdminLoginPage` calls `setToken(res.token)` (`localStorage.setItem('taruna_admin_token', token)`) and navigates to `/admin`.
5. **Route Guard (`ProtectedRoute.jsx`)**:
   - `/admin` is wrapped in `<ProtectedRoute>`. It calls `api.me()` (`GET /api/auth/me` with `Authorization: Bearer <token>`).
   - `requireAuth` (`server/src/common/middleware/authMiddleware.js`) verifies the JWT and returns `{ admin: req.admin }`.
   - `ProtectedRoute` sets `status = 'authenticated'` and renders `AdminDashboardPage`.

```mermaid
sequenceDiagram
    participant U as AdminLoginPage
    participant A as apiClient.js
    participant R as authRoutes / authController
    participant S as authService + bcryptjs
    participant DB as PostgreSQL (admins)

    U->>A: api.login(username, password)
    A->>R: POST /api/auth/login
    R->>S: authService.login()
    S->>DB: SELECT * FROM admins WHERE username = $1
    DB-->>S: admin row (passwordHash)
    S->>S: bcrypt.compare() & signToken()
    S-->>A: 200 { token, admin }
    A-->>U: setToken(token) -> navigate('/admin')
```

---

**Previous:** [User Request Lifecycle](./USER-REQUEST-LIFECYCLE.md) | **Next:** [Create Data Flow](./CREATE-DATA-FLOW.md)
