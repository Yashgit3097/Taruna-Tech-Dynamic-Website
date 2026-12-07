# Realtime Communication

Your application achieves **instant multi-tab synchronization** without polling by pairing **Socket.IO** with **TanStack React Query**.

---

## How It Works (`server/src/realtime/socket.js` ↔ `client/src/app/realtime/socketClient.js`)

```mermaid
sequenceDiagram
    participant Admin as Admin Tab (/admin)
    participant API as Express + realtimeSyncMiddleware
    participant IO as Socket.IO Server
    participant Visitor as Visitor Tab (/)

    Admin->>API: PATCH /api/admin/home/settings
    API-->>Admin: 200 OK
    Note over API: res.on('finish') sees 2xx PATCH
    API->>IO: emitContentUpdate('home', { method: 'PATCH', path })
    IO-->>Admin: cms:updated { domain: 'home' }
    IO-->>Visitor: cms:updated { domain: 'home' }
    Visitor->>Visitor: queryClient.invalidateQueries(['page', 'home'])
    Visitor->>API: GET /api/home (auto refetch)
```

---

## Smart Cross-Domain Invalidation (`socketClient.js`)

When `useRealtimeSync()` receives `cms:updated`:
- It invalidates `['page', domain]` and `['admin', domain]`.
- If `domain === 'services'`, it also invalidates `['page', 'contact']` (because the Footer displays services!) and `['page', 'home']` (because Home displays the services grid!).
- If `domain === 'brand'` or `'contact'`, it invalidates both `['page', 'brand']` and `['page', 'contact']` across every open page.

---

**Previous:** [Delete Data Flow](./DELETE-DATA-FLOW.md) | **Next:** [Chapter 6 — Configuration & Deployment](../06-CONFIGURATION-AND-DEPLOYMENT/README.md)
