import { http } from './http.jsx';

export async function addReview(payload) {
  const { data } = await http.post('/reviews', payload);
  return data;
}
