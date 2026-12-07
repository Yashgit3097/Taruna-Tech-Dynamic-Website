# Build and Deployment

## 1. Building the Frontend (`client/`)

```powershell
cd client
npm run lint
npm run build
```
Vite compiles and code-splits the React app into `client/dist/` (with separate lazy-loaded chunks per page).

---

## 2. Running the Backend (`server/`)

```powershell
cd server
npm start
```
On boot, `server.js`:
- Runs `seedDatabase()` (safe on existing DBs—only inserts into empty tables).
- Runs `careersService.cleanupExpiredResumes()` and schedules it every 6 hours.
- Serves `/api/*`, `/uploads/*`, and Socket.IO on `PORT` (default `5000`).

---

## 3. Production Checklist

- Set a strong random `JWT_SECRET` in `server/.env`.
- Set `CLIENT_URL` to your production domain(s) (comma-separated) so `corsMiddleware` allows browser requests.
- Persist the `server/uploads/` directory on durable storage so uploaded logos, videos, and `.pdf.gz` resumes survive restarts.
- Note: `server/src/app.js` does not serve `client/dist/` directly—in production, either serve `client/dist/` via Nginx/Vercel/CDN with `VITE_API_BASE_URL` pointing to the API, or reverse-proxy `/api`, `/uploads`, and `/socket.io` to the Node server.

---

**Previous:** [Development Setup](./DEVELOPMENT-SETUP.md) | **Next:** [Chapter 7 — Learning Guide](../07-LEARNING-GUIDE/README.md)
