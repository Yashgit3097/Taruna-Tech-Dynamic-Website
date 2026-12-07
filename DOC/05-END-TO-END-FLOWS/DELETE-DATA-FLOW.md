# Delete Data Flow

Deleting data in your application happens in two ways: **record deletion** and **automatic/manual file cleanup**.

---

## 1. Deleting a Collection Item (e.g. a Service or Lead)

1. **Inline Confirmation**: In `CollectionPanel` (`AdminFormUI.jsx`) or Leads/Demo Requests (`AdminDashboardPage.jsx`), clicking the trash icon reveals **Confirm / Cancel** buttons to prevent accidental clicks.
2. **API Call**: Confirming calls `handleDelete('services', id)` → `api.deleteService(id)` → `DELETE /api/admin/services/:id`.
3. **Backend**: `requireAuth` → `servicesController.remove` → `servicesService.remove` → `servicesRepository.remove(id)` executes `DELETE FROM services WHERE id = $1`.
4. **Realtime Refresh**: `realtimeSyncMiddleware` emits `cms:updated` (`domain: 'services'`), updating both `/admin` and `/services`.

---

## 2. Deleting Replaced Media & Expired Resumes

- **Replaced Media (`server/src/modules/media/routes/mediaRoutes.js`)**: When uploading a new logo/video, `deleteOldUpload(req.body?.previousUrl, req.file.filename)` safely deletes the previous `/uploads/*` file from disk.
- **30-Day Resume Auto-Deletion (`server/src/modules/careers/services/careersService.js`)**:
  - Every 6 hours (and on server boot in `server.js`), `cleanupExpiredResumes()` queries `career_applications` where `resume_expires_at <= NOW()` and `resume_deleted_at IS NULL`.
  - It unlinks the `.pdf` / `.pdf.gz` file from `server/uploads/resume/` and sets `resume_deleted_at = NOW()`.

---

**Previous:** [Update Data Flow](./UPDATE-DATA-FLOW.md) | **Next:** [Realtime Communication](./REALTIME-COMMUNICATION.md)
