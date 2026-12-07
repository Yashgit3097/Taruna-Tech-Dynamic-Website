# Update Data Flow

One of the cleanest patterns in your codebase is **differential partial patching**—never sending unchanged fields over the wire!

---

## Story: Admin Edits `heroTitleLine1` and Clicks Save

1. **Typing**: In `AdminDashboardPage.jsx`, typing in `Field` calls `setSettings({ ...settings, heroTitleLine1: 'New Title' })`.
2. **Draft Tracking**: `setSettings` compares each key against `serverSettings` and stores only changed keys in `draftEdits`. `AdminLivePreview` updates immediately.
3. **Click Save**: `saveSettings()` loops through `[domain, patchFn]` pairs (e.g., `['home', api.patchHomeSettings]`).
4. **Client Diff (`diffPatch`)**: `diffPatch(snapshots.home, currentSlice)` (`client/src/app/api/apiClient.js`) produces `{ heroTitleLine1: 'New Title' }`—just 1 key out of 60+!
5. **HTTP `PATCH`**: `api.patchHomeSettings(patch)` sends `PATCH /api/admin/home/settings`.
6. **Server Whitelist (`buildPartialPatch`)**:
   - `requireAuth` verifies the JWT.
   - `homeController.patchSettings` → `homeService.patchSettings` calls `buildPartialPatch(req.body, ALLOWED_KEYS)` (`server/src/common/utils/patchHelper.js`).
   - `homeRepository.patchSettings(patch)` runs `UPDATE home_settings SET hero_title_line1 = $1, updated_at = $2 WHERE id = 1 RETURNING *`.
7. **Sync**: `invalidateDomain('home')` + Socket.IO `cms:updated` refresh both the admin snapshot and any open public `/` tabs.

---

**Previous:** [Read Data Flow](./READ-DATA-FLOW.md) | **Next:** [Delete Data Flow](./DELETE-DATA-FLOW.md)
