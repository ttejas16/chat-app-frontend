import { API_BASE, GENERAL_ERROR_MESSAGE } from './auth.api';
import { tokenStore } from './tokenStore';

export async function getInvites() {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const response = await fetch(`${API_BASE}/invites`, {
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

export async function sendInvite({
  email,
  inviteMessage,
}: {
  email: string;
  inviteMessage: string | null;
}) {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const response = await fetch(`${API_BASE}/invites`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${tokenStore.get()}`,
    },
    body: JSON.stringify({ email, inviteMessage }),
  });

  if (!response.ok) {
    const { error } = await response.json();
    throw new Error(error?.message ?? GENERAL_ERROR_MESSAGE);
  }

  return response.json();
}

export async function acceptInvite(id: string) {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const response = await fetch(`${API_BASE}/invites/${id}/accept`, {
    method: 'POST',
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

export async function rejectInvite(id: string) {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const response = await fetch(`${API_BASE}/invites/${id}/reject`, {
    method: 'POST',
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
