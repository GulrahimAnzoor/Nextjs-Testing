import { setCors, handleOptions } from '../../../lib/cors.jsx';
import { registerSchema } from '../../../validators/auth.schema.jsx';
import { findUserByEmail, createUser } from '../../../services/user.service.jsx';
import { hashPassword } from '../../../lib/hash.jsx';
import { signToken } from '../../../lib/auth.jsx';

export default async function handler(req, res) {
  setCors(res);
  if (handleOptions(req, res)) return;

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, message: 'Method Not Allowed' });
  }

  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, message: 'Invalid data', errors: parsed.error.flatten() });
  }

  const { name, email, password } = parsed.data;

  const existing = await findUserByEmail(email);
  if (existing) {
    return res.status(409).json({ ok: false, message: 'Email already used' });
  }

  const hashed = await hashPassword(password);
  const user = await createUser({ name, email, password: hashed });

  const token = signToken({ id: user.id, email: user.email, role: user.role, name: user.name });

  return res.status(201).json({ ok: true, token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
}
