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
    const socket = getSocket();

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

    socket.on('cms:updated', handleUpdate);
    return () => {
      socket.off('cms:updated', handleUpdate);
    };
  }, []);
}
