import { User } from '../types';

const BASE_URL = 'https://reqres.in/api';

export async function loginApi(
  email: string,
  password: string,
): Promise<string> {
  const response = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': 'reqres-free-v1',
    },
    body: JSON.stringify({ email, password }),
  });
  const data = await response.json();
  if (!response.ok) {
    const message = data?.error || 'Login failed';
    throw new Error(message);
  }
  return data.token;
}

export async function fetchUsers(
  token: string | null,
  page: number = 1,
): Promise<{ users: User[]; page: number; totalPages: number }> {
  const response = await fetch(`${BASE_URL}/users?page=${page}`, {
    headers: token
      ? { Authorization: `Bearer ${token}` }
      : { 'x-api-key': 'reqres-free-v1' },
  });
  const data = await response.json();
  if (!response.ok) throw new Error('Failed to fetch users');
  return { users: data.data, page: data.page, totalPages: data.total_pages };
}

export async function fetchUserDetail(
  token: string | null,
  userId: number,
): Promise<User> {
  const response = await fetch(`${BASE_URL}/users/${userId}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  });
  const data = await response.json();
  if (!response.ok) throw new Error('Failed to fetch user details');
  return data.data;
}
