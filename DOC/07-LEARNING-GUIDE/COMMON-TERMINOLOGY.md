# Common Terminology

- **SPA (Single-Page Application)**: The browser loads one `index.html` and React Router swaps pages in JavaScript without full page reloads.
- **Lazy Loading (`React.lazy`)**: Splitting JS bundles per route so visitors only download the code for the page they visit.
- **TanStack Query (`useQuery` / `useMutation`)**: A library that caches API responses in memory, tracks `isLoading` / `isError`, and refetches automatically when invalidated.
- **Cache Invalidation**: Marking a query key (like `['page', 'home']`) as stale so React Query automatically refetches fresh data from the backend.
- **JWT (JSON Web Token)**: A signed string stored in `localStorage` (`taruna_admin_token`) proving to the backend that the user logged in as admin.
- **Drizzle ORM**: A lightweight TypeScript/JavaScript SQL builder where tables are defined in code (`pgTable`) and compiled to parameterized PostgreSQL queries.
- **JSONB**: PostgreSQL's binary JSON column type, used here for flexible arrays/objects like `navLinks`, `features`, `technologies`, and `servicesProcessSteps`.
- **Singleton Row (`id = 1`)**: A settings table designed to hold a single row (`where(eq(table.id, 1))`) for a page's configuration.
- **Differential Patch (`diffPatch` + `buildPartialPatch`)**: Sending only changed fields in a `PATCH` request and whitelisting them on the server.

---

**Previous:** [Important Files to Understand](./IMPORTANT-FILES-TO-UNDERSTAND.md) | **Next:** [Debugging Guide](./DEBUGGING-GUIDE.md)
