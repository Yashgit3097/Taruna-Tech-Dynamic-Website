# Application Entry Point

When someone visits your website, how does React actually wake up? Let's trace the exact boot sequence.

---

## Step 1: `client/index.html`
The browser downloads `client/index.html` first. Inside it:
- Sets `<html lang="en" class="dark scroll-smooth">`
- Defines SEO meta tags, Open Graph tags, Twitter Card tags, and JSON-LD `Organization` structured data for Taruna Technology.
- Provides an empty `<div id="root"></div>` and loads `<script type="module" src="/src/main.jsx"></script>`.

---

## Step 2: `client/src/main.jsx`
`main.jsx` is the JavaScript entry point:
1. Imports `StrictMode` from `react` and `createRoot` from `react-dom/client`.
2. Imports `./index.css` (which loads Tailwind CSS v4 and custom utility classes).
3. Mounts `<App />` into `document.getElementById('root')`.

---

## Step 3: `client/src/App.jsx`
`App.jsx` sets up the two global providers before rendering any page:

```jsx
function RealtimeBridge() {
  useRealtimeSync();
  return null;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RealtimeBridge />
      <AppRouter />
    </QueryClientProvider>
  );
}
```

- **`<QueryClientProvider client={queryClient}>`**: Gives every component in the tree access to TanStack Query's shared cache (`client/src/app/query/queryClient.js`).
- **`<RealtimeBridge />`**: Calls `useRealtimeSync()` (`client/src/app/realtime/socketClient.js`) once at the root so a single Socket.IO listener stays active for the entire session.
- **`<AppRouter />`**: Hands control to `client/src/router/index.jsx` to decide which page component to render.

---

**Previous:** [Frontend Architecture](./FRONTEND-ARCHITECTURE.md) | **Next:** [Routing and Page Flow](./ROUTING-AND-PAGE-FLOW.md)
