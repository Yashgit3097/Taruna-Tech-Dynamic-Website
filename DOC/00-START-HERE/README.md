# Taruna Technology — Complete Codebase Learning Book

Welcome! Think of this `DOC/` folder as a **guided, story-driven book** about your own application. Instead of dry reference tables alone, each chapter walks you through *what actually happens* when someone opens your website, edits content in the Admin Dashboard, submits a job application, or saves a record to PostgreSQL.

> **How to read this documentation:** Read the chapters in numerical order (`00` → `08`). Every folder has a `README.md` that summarizes what you will learn and links directly to the next chapter.

---

## Master Table of Contents

### Chapter 0: Start Here (`00-START-HERE/`)
1. [Master Table of Contents](./README.md) *(you are here)*
2. [Project Overview](./PROJECT-OVERVIEW.md) — What the Taruna Technology platform does for visitors and admins.
3. [Technology Stack](./TECHNOLOGY-STACK.md) — Every real library in `client/` and `server/` and *why* it is used.

### Chapter 1: Understanding Architecture (`01-UNDERSTANDING-ARCHITECTURE/`)
1. [Architecture Overview](../01-UNDERSTANDING-ARCHITECTURE/README.md)
2. [Complete System Architecture](../01-UNDERSTANDING-ARCHITECTURE/COMPLETE-SYSTEM-ARCHITECTURE.md) — The big picture with Mermaid diagrams.
3. [Project Folder Structure](../01-UNDERSTANDING-ARCHITECTURE/PROJECT-FOLDER-STRUCTURE.md) — Where everything lives in `client/` and `server/`.
4. [Application Data Flow](../01-UNDERSTANDING-ARCHITECTURE/APPLICATION-DATA-FLOW.md) — How a click travels from React to PostgreSQL and back in real time.

### Chapter 2: The Frontend Journey (`02-FRONTEND-JOURNEY/`)
1. [Frontend Journey Overview](../02-FRONTEND-JOURNEY/README.md)
2. [Frontend Architecture](../02-FRONTEND-JOURNEY/FRONTEND-ARCHITECTURE.md) — Feature-sliced folders, lazy loading, and shared UI.
3. [Application Entry Point](../02-FRONTEND-JOURNEY/APPLICATION-ENTRY-POINT.md) — From `client/index.html` to `main.jsx` to `App.jsx`.
4. [Routing and Page Flow](../02-FRONTEND-JOURNEY/ROUTING-AND-PAGE-FLOW.md) — How React Router v7 maps 17 routes and protects `/admin`.
5. [Component Architecture](../02-FRONTEND-JOURNEY/COMPONENT-ARCHITECTURE.md) — Layouts, modals, SEO, and the Admin Dashboard UI.
6. [State Management](../02-FRONTEND-JOURNEY/STATE-MANAGEMENT.md) — TanStack Query caching, `draftEdits` diffing, and local state.
7. [API Integration](../02-FRONTEND-JOURNEY/API-INTEGRATION.md) — How `apiClient.js` wraps `fetch`, JWT headers, and `diffPatch`.
8. [Frontend Execution Flow](../02-FRONTEND-JOURNEY/FRONTEND-EXECUTION-FLOW.md) — Step-by-step trace of a page render.

### Chapter 3: The Backend Journey (`03-BACKEND-JOURNEY/`)
1. [Backend Journey Overview](../03-BACKEND-JOURNEY/README.md)
2. [Backend Architecture](../03-BACKEND-JOURNEY/BACKEND-ARCHITECTURE.md) — The 4-layer module pattern (`routes → controller → service → repository`).
3. [Server Startup Flow](../03-BACKEND-JOURNEY/SERVER-STARTUP-FLOW.md) — How `server.js` seeds the DB, starts cleanup timers, and binds Socket.IO.
4. [Routes and Endpoints](../03-BACKEND-JOURNEY/ROUTES-AND-ENDPOINTS.md) — How `app.js` mounts all 15 API modules.
5. [Controllers and Services](../03-BACKEND-JOURNEY/CONTROLLERS-AND-SERVICES.md) — Request handling, business rules, and `patchHelper.js`.
6. [Middleware and Validation](../03-BACKEND-JOURNEY/MIDDLEWARE-AND-VALIDATION.md) — CORS, JSON parsing, Multer uploads, and real-time sync.
7. [Authentication and Authorization](../03-BACKEND-JOURNEY/AUTHENTICATION-AND-AUTHORIZATION.md) — `bcryptjs`, JWT signing, and `requireAuth`.
8. [Error Handling](../03-BACKEND-JOURNEY/ERROR-HANDLING.md) — `AppError` and the global Express error handler.
9. [Backend Execution Flow](../03-BACKEND-JOURNEY/BACKEND-EXECUTION-FLOW.md) — Step-by-step trace of an incoming HTTP request.

### Chapter 4: The Database Journey (`04-DATABASE-JOURNEY/`)
1. [Database Journey Overview](../04-DATABASE-JOURNEY/README.md)
2. [Database Architecture](../04-DATABASE-JOURNEY/DATABASE-ARCHITECTURE.md) — Local PostgreSQL + Drizzle ORM design.
3. [Database Connection](../04-DATABASE-JOURNEY/DATABASE-CONNECTION.md) — `pg.Pool`, SSL detection, and `ensureDb.js`.
4. [Schema and Models](../04-DATABASE-JOURNEY/SCHEMA-AND-MODELS.md) — All 26 tables across 13 Drizzle schema files.
5. [Table Relationships](../04-DATABASE-JOURNEY/TABLE-RELATIONSHIPS.md) — Singleton settings vs. collection tables & logical links.
6. [Queries and CRUD Operations](../04-DATABASE-JOURNEY/QUERIES-AND-CRUD-OPERATIONS.md) — Real Drizzle `select`, `insert`, `update`, and `delete` patterns.
7. [Database Execution Flow](../04-DATABASE-JOURNEY/DATABASE-EXECUTION-FLOW.md) — How a Drizzle query becomes SQL and returns rows.

### Chapter 5: End-to-End Flows (`05-END-TO-END-FLOWS/`)
1. [End-to-End Flows Overview](../05-END-TO-END-FLOWS/README.md)
2. [User Request Lifecycle](../05-END-TO-END-FLOWS/USER-REQUEST-LIFECYCLE.md) — Visiting `/` from browser URL bar to painted pixels.
3. [Login and Registration Flow](../05-END-TO-END-FLOWS/LOGIN-AND-REGISTRATION-FLOW.md) — Admin login, JWT storage, and `ProtectedRoute` verification.
4. [Create Data Flow](../05-END-TO-END-FLOWS/CREATE-DATA-FLOW.md) — Creating a service/product or submitting a PDF resume.
5. [Read Data Flow](../05-END-TO-END-FLOWS/READ-DATA-FLOW.md) — Fetching public pages and admin tab snapshots.
6. [Update Data Flow](../05-END-TO-END-FLOWS/UPDATE-DATA-FLOW.md) — Partial `PATCH` updates with `diffPatch` and `buildPartialPatch`.
7. [Delete Data Flow](../05-END-TO-END-FLOWS/DELETE-DATA-FLOW.md) — Deleting items and cleaning up uploaded media/resumes.
8. [Realtime Communication](../05-END-TO-END-FLOWS/REALTIME-COMMUNICATION.md) — How Socket.IO broadcasts `cms:updated` to refresh open tabs instantly.

### Chapter 6: Configuration & Deployment (`06-CONFIGURATION-AND-DEPLOYMENT/`)
1. [Configuration & Deployment Overview](../06-CONFIGURATION-AND-DEPLOYMENT/README.md)
2. [Environment Variables](../06-CONFIGURATION-AND-DEPLOYMENT/ENVIRONMENT-VARIABLES.md)
3. [Dependencies and Packages](../06-CONFIGURATION-AND-DEPLOYMENT/DEPENDENCIES-AND-PACKAGES.md)
4. [Development Setup](../06-CONFIGURATION-AND-DEPLOYMENT/DEVELOPMENT-SETUP.md)
5. [Build and Deployment](../06-CONFIGURATION-AND-DEPLOYMENT/BUILD-AND-DEPLOYMENT.md)

### Chapter 7: Learning Guide (`07-LEARNING-GUIDE/`)
1. [Learning Guide Overview](../07-LEARNING-GUIDE/README.md)
2. [How to Read This Codebase](../07-LEARNING-GUIDE/HOW-TO-READ-THIS-CODEBASE.md)
3. [Important Files to Understand](../07-LEARNING-GUIDE/IMPORTANT-FILES-TO-UNDERSTAND.md)
4. [Common Terminology](../07-LEARNING-GUIDE/COMMON-TERMINOLOGY.md)
5. [Debugging Guide](../07-LEARNING-GUIDE/DEBUGGING-GUIDE.md)

### Chapter 8: Reference (`08-REFERENCE/`)
1. [Reference Overview](../08-REFERENCE/README.md)
2. [API Reference](../08-REFERENCE/API-REFERENCE.md)
3. [Database Reference](../08-REFERENCE/DATABASE-REFERENCE.md)
4. [Architecture Diagrams](../08-REFERENCE/ARCHITECTURE-DIAGRAMS.md)

---

## Learning Progress Checklist

Track your progress as you read through the chapters:

- [ ] **Chapter 0 (`00-START-HERE`)**: Understand what the app does and why each technology is used.
- [ ] **Chapter 1 (`01-UNDERSTANDING-ARCHITECTURE`)**: Picture the whole system (`client/` ↔ `server/` ↔ PostgreSQL + Socket.IO).
- [ ] **Chapter 2 (`02-FRONTEND-JOURNEY`)**: Trace React startup, lazy routing, `usePageData`, and `AdminDashboardPage`.
- [ ] **Chapter 3 (`03-BACKEND-JOURNEY`)**: Trace Express startup, routes, controllers, services, auth, and error handling.
- [ ] **Chapter 4 (`04-DATABASE-JOURNEY`)**: Understand Drizzle schemas, `pg.Pool`, and CRUD queries.
- [ ] **Chapter 5 (`05-END-TO-END-FLOWS`)**: Follow complete Create, Read, Update, Delete, Auth, and Socket.IO flows.
- [ ] **Chapter 6 (`06-CONFIGURATION-AND-DEPLOYMENT`)**: Know every `.env` variable, script, and deployment step.
- [ ] **Chapter 7 (`07-LEARNING-GUIDE`)**: Learn debugging habits and key files for independent development.
- [ ] **Chapter 8 (`08-REFERENCE`)**: Bookmark the API, Database, and Diagram cheat sheets.

---

**Next Step:** Start reading [Project Overview](./PROJECT-OVERVIEW.md).
