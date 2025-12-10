// client/src/hooks/useNotifications.js
import { useEffect } from 'react';
import { io } from 'socket.io-client';

export default function useNotifications(token, userId) {
  useEffect(() => {
    if (!token) return;
    const socket = io('http://localhost:5000', {
      auth: { token },
    });

    socket.on('connect', () => {
      socket.emit('join', userId);
    });

    socket.on('reminder', (payload) => {
      if (Notification.permission === 'granted') {
        new Notification(payload.title, { body: payload.message });
      } else {
        Notification.requestPermission().then(permission => {
          if (permission === 'granted') new Notification(payload.title, { body: payload.message });
        });
      }
    });

    return () => {
      socket.disconnect();
    };
  }, [token, userId]);
}
