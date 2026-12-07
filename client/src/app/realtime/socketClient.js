import { useEffect } from 'react';
import { io } from 'socket.io-client';
import { env } from '../../config/env';
import { queryClient } from '../query/queryClient';

let socketInstance = null;

export function getSocket() {
  if (!socketInstance) {
    socketInstance = io(env.apiBaseUrl, {
      transports: ['websocket', 'polling'],
      autoConnect: true,
    });
  }
  return socketInstance;
}

export function useRealtimeSync() {
  useEffect(() => {
    let socket = null;
    let active = true;

    const handleUpdate = (event) => {
      const domain = event?.domain || 'all';
      if (domain === 'all') {
        queryClient.invalidateQueries();
        return;
      }

      // Invalidate both public page queries and admin tab queries for this domain
      queryClient.invalidateQueries({ queryKey: ['page', domain] });
      queryClient.invalidateQueries({ queryKey: ['admin', domain] });

      // Cross-domain layout dependencies
      if (domain === 'services') {
        queryClient.invalidateQueries({ queryKey: ['page', 'contact'] });
        queryClient.invalidateQueries({ queryKey: ['page', 'home'] });
      }
      if (domain === 'brand' || domain === 'contact') {
        queryClient.invalidateQueries({ queryKey: ['page', 'brand'] });
        queryClient.invalidateQueries({ queryKey: ['page', 'contact'] });
      }
    };

    // Defer socket connection slightly so initial paint / LCP isn't delayed
    const timer = setTimeout(() => {
      if (!active) return;
      socket = getSocket();
      socket.on('cms:updated', handleUpdate);
    }, 1000);

    return () => {
      active = false;
      clearTimeout(timer);
      if (socket) socket.off('cms:updated', handleUpdate);
    };
  }, []);
}
