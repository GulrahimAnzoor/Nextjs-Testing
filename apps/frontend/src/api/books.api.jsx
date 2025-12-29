import { http } from './http.jsx';

export async function listBooks(q = '') {
  const { data } = await http.get('/books', { params: q ? { q } : {} });
  return data;
}

export async function getBook(id) {
  const { data } = await http.get(`/books/${id}`);
  return data;
}

export async function createBook(payload) {
  const { data } = await http.post('/books', payload);
  return data;
}

export async function updateBook(id, payload) {
  const { data } = await http.put(`/books/${id}`, payload);
  return data;
}

export async function deleteBook(id) {
  const { data } = await http.delete(`/books/${id}`);
  return data;
}
