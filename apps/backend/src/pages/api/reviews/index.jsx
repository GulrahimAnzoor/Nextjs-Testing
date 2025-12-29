import { setCors, handleOptions } from '../../../lib/cors.jsx';
import { reviewCreateSchema } from '../../../validators/review.schema.jsx';
import { getTokenFromRequest, verifyToken } from '../../../lib/auth.jsx';
import { addReview } from '../../../services/review.service.jsx';

export default async function handler(req, res) {
  setCors(res);
  if (handleOptions(req, res)) return;

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, message: 'Method Not Allowed' });
  }

  const token = getTokenFromRequest(req);
  if (!token) return res.status(401).json({ ok: false, message: 'Unauthorized' });

  let user;
  try {
    user = verifyToken(token);
  } catch {
    return res.status(401).json({ ok: false, message: 'Invalid token' });
  }

  const parsed = reviewCreateSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, message: 'Invalid data', errors: parsed.error.flatten() });
  }

  const created = await addReview({ userId: user.id, ...parsed.data });
  return res.status(201).json({ ok: true, data: created });
}
