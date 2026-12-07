# State Management

Your application does **not** use Redux or Zustand. Instead, it separates **Server State** (handled by TanStack React Query) from **Local UI / Draft State** (handled by React `useState` & `useMemo`).

---

## 1. Server State with TanStack React Query

Global configuration lives in `client/src/app/query/queryClient.js`:
- `staleTime: 30_000` (30 seconds before public data is considered stale)
- `gcTime: 10 * 60_000` (10 minutes in memory cache)
- `refetchOnWindowFocus: false`
- `retry: 1`

### Public Pages: `usePageData` (`client/src/hooks/usePageData.js`)
Every public page calls `usePageData(fetcher)`:
- Caches the page's data under `['page', domainKey]` (or `['page', domainKey, pathname]` for detail pages like `/blog/:slug`).
- Caches shared header/footer data under `['page', 'brand']` and `['page', 'contact']` with `staleTime: 60_000`.
- Returns `{ data, brand, contact, footerServices, loading, error, navigateWithLoader }`.

### Admin Dashboard: `useAdminTabData` (`client/src/features/dashboard/hooks/useAdminData.js`)
The Admin Dashboard has 17 tabs, so fetching all 12 API domains on load would be wasteful. Instead:
- `TAB_TO_DOMAINS` maps each `activeTab` to only the domains it needs (e.g., `hero` → `['brand', 'home']`).
- Queries use `enabled: isNeeded(domain)` and `staleTime: 0`, `refetchOnMount: 'always'` so admins always see fresh database values.
- Exposes `isTabInitialLoading`, `isTabFetching`, `tabError`, `refetchTab`, `invalidateDomain`, and optimistic `useMutation` hooks for leads and demo requests.

---

## 2. Admin Draft Diffing (`draftEdits` + `serverSettings`)

In `AdminDashboardPage.jsx`:
- `serverSettings` merges the latest fetched snapshots from `useAdminTabData`.
- `draftEdits` holds **only the fields the admin has changed** locally.
- `settings` merges `{ ...serverSettings, ...draftEdits }` so both the form inputs and `AdminLivePreview` reflect edits instantaneously.
- When `setSettings` runs, it compares the new value against `serverSettings[k]` using `JSON.stringify`; if reverted back to the server value, it deletes the key from `draftEdits`!
- Clicking **Save** calls `diffPatch(initialSlice, currentSlice)` and sends only changed fields in a `PATCH` request.

---

**Previous:** [Component Architecture](./COMPONENT-ARCHITECTURE.md) | **Next:** [API Integration](./API-INTEGRATION.md)
