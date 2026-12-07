# Development Setup

## Prerequisites
- **Node.js** (ESM-capable, e.g., v20+ / v24)
- **Local PostgreSQL** running on `127.0.0.1:5432`

## Step-by-Step Local Setup

1. **Install Dependencies**:
   - Root: `npm install`
   - Client: `cd client && npm install`
   - Server: `cd server && npm install`
2. **Configure `server/.env`**:
   Ensure `DATABASE_URL` points to your local PostgreSQL instance (e.g., `postgresql://postgres:123456@localhost:5432/taruna_tech`).
3. **Create Database & Push Schema**:
   ```powershell
   cd server
   npm run db:ensure
   npm run db:push
   ```
4. **Start Both Servers**:
   From the project root:
   ```powershell
   npm run dev
   ```
   - Frontend: `http://localhost:5173`
   - Backend + Socket.IO: `http://localhost:5000`
   - Health check: `http://localhost:5000/api/health`
5. **Admin Login**:
   Visit `http://localhost:5173/admin/login` (default seeded account in `seed.js`: `admin` / `123456`).

---

**Previous:** [Dependencies and Packages](./DEPENDENCIES-AND-PACKAGES.md) | **Next:** [Build and Deployment](./BUILD-AND-DEPLOYMENT.md)
