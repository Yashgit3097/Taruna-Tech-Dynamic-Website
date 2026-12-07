import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './app/query/queryClient';
import { useRealtimeSync } from './app/realtime/socketClient';
import AppRouter from './router';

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
