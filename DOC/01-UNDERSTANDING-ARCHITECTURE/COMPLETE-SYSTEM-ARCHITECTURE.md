# Complete System Architecture

Think of your application as a **three-story building** with an **elevator (Socket.IO)** running alongside it:

1. **Top Floor — The Browser (`client/`)**: A React 19 Single-Page Application (SPA) served by Vite (`localhost:5173` in dev). It renders public pages and the Admin CMS Dashboard, caches server data in TanStack Query, and sends HTTP requests via `fetch` in `client/src/app/api/apiClient.js`.
2. **Middle Floor — The API Server (`server/`)**: An Express 5 + Node.js HTTP server (`localhost:5000`). It enforces CORS, verifies JWT admin tokens, processes file uploads with Multer, runs business rules in Services, and serves static files from `server/uploads/`.
3. **Ground Floor — PostgreSQL (`taruna_tech`)**: A local PostgreSQL database holding 26 tables, accessed through Drizzle ORM (`drizzle-orm/node-postgres`) and `pg.Pool` (`server/src/database/db.js`).
4. **The Real-Time Elevator — Socket.IO**: Attached to the exact same `http.Server` as Express (`server/src/realtime/socket.js`). Whenever any `POST`, `PUT`, `PATCH`, or `DELETE` request succeeds, `realtimeSyncMiddleware` broadcasts a `cms:updated` event so all open browser tabs refresh their React Query caches automatically.

---

## System Architecture Diagram

```mermaid
flowchart TB
    subgraph Browser["Browser (React 19 SPA - Port 5173)"]
        UI["Public Pages & AdminDashboardPage"]
        RQ["TanStack React Query Cache"]
        API["apiClient.js (native fetch + JWT)"]
        SC["socketClient.js (useRealtimeSync)"]
    end

    subgraph Server["Node.js + Express 5 + Socket.IO (Port 5000)"]
        CORS["corsMiddleware"]
        JSON["express.json (10MB limit)"]
        RTS["realtimeSyncMiddleware"]
        AUTH["requireAuth (JWT verify)"]
        ROUTES["15 Modular Routes (/api/*)"]
        CTRL["Controllers -> Services -> Repositories"]
        UPLOAD["Multer (uploads/ & uploads/resume/*.gz)"]
        SIO["Socket.IO Server (cms:updated)"]
    end

    subgraph DB["Local PostgreSQL (taruna_tech)"]
        POOL["pg.Pool + Drizzle ORM (db.js)"]
        TABLES["26 Tables (13 schema files)"]
    end

    UI --> RQ
    RQ --> API
    API -->|"HTTP/REST + Bearer JWT"| CORS
    CORS --> JSON --> RTS --> ROUTES
    ROUTES --> AUTH --> CTRL
    ROUTES --> UPLOAD
    CTRL --> POOL --> TABLES
    RTS -->|"On 2xx mutating response"| SIO
    SIO -->|"WebSocket cms:updated"| SC
    SC -->|"invalidateQueries()"| RQ
```

---

## Why This Architecture Works So Well

- **Clean Separation**: The React frontend never talks to PostgreSQL directly; it only calls REST endpoints in `client/src/app/api/apiClient.js`.
- **Per-Page Domain Endpoints**: Instead of one giant `/api/all` call, each page fetches only what it needs (`/api/home`, `/api/services`, `/api/blog`, etc.), plus shared `/api/brand` and `/api/contact` for the Navbar and Footer.
- **Zero-Refresh Live Sync**: Because `realtimeSyncMiddleware` sits in `server/src/app.js`, you don't have to manually emit Socket.IO events inside every controller—every successful mutation automatically notifies connected clients.

---

**Previous:** [Chapter 1 Overview](./README.md) | **Next:** [Project Folder Structure](./PROJECT-FOLDER-STRUCTURE.md)
