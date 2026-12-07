import { useEffect } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './app/query/queryClient';
import { useRealtimeSync } from './app/realtime/socketClient';
import AppRouter from './router';

function RealtimeBridge() {
  useRealtimeSync();
  return null;
}

function GlossyPointerTracker() {
  useEffect(() => {
    const selector = '.glass-card, .btn-gradient, [data-glossy], button';
    const onPointerMove = (e) => {
      const target = e.target instanceof Element ? e.target.closest(selector) : null;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      target.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };
    document.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => document.removeEventListener('pointermove', onPointerMove);
  }, []);
  return null;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RealtimeBridge />
      <GlossyPointerTracker />
      <AppRouter />
    </QueryClientProvider>
  );
}
