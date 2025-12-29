import { http } from './http.jsx';

export async function register(payload) {
  const { data } = await http.post('/auth/register', payload);
  return data;
}

export async function login(payload) {
  const { data } = await http.post('/auth/login', payload);
  return data;
}
