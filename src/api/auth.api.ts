import { tokenStore } from './tokenStore';

export const API_BASE = 'http://localhost:3000/api/v1';
export const GENERAL_ERROR_MESSAGE = 'Something weng wrong!';

export async function login(creds: { email: string; password: string }) {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(creds),
  });

  if (!response.ok) {
    const { error } = await response.json();
    throw new Error(error?.message ?? GENERAL_ERROR_MESSAGE);
  }

  return response.json();
}

export async function signup(creds: {
  userName: string;
  email: string;
  password: string;
}) {
  const response = await fetch(`${API_BASE}/auth/signup`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(creds),
  });

  if (!response.ok) {
    const { error } = await response.json();
    throw new Error(error?.message ?? GENERAL_ERROR_MESSAGE);
  }

  return response.json();
}

export async function getUser() {
  const response = await fetch(`${API_BASE}/auth/me`, {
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
