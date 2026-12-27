import { API_BASE, GENERAL_ERROR_MESSAGE } from './auth.api';
import { tokenStore } from './tokenStore';

export async function getRooms() {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const response = await fetch(`${API_BASE}/rooms`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${tokenStore.get()}`,
    },
  });

  if (!response.ok) {
    const { error } = await response.json();
    throw new Error(error?.message ?? GENERAL_ERROR_MESSAGE);
  }

  return response.json();
}

export async function getMessages(roomId: string) {
  const response = await fetch(`${API_BASE}/rooms/${roomId}/messages`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${tokenStore.get()}`,
    },
  });

  if (!response.ok) {
    const { error } = await response.json();
    throw new Error(error?.message ?? GENERAL_ERROR_MESSAGE);
  }

  return response.json();
}
