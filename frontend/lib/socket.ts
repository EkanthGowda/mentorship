import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080';

export function createSessionClient(token: string) {
  const client = new Client({
    webSocketFactory: () => new SockJS(`${apiUrl}/ws`),
    connectHeaders: {
      Authorization: `Bearer ${token}`,
    },
    debug: () => undefined,
    reconnectDelay: 3000,
  });

  return client;
}
