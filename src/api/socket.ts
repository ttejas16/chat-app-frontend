import { io } from 'socket.io-client';
import { tokenStore } from './tokenStore';

export const socket = io('http://localhost:3000', {
  autoConnect: false,
  auth: { token: tokenStore.get() },
});
