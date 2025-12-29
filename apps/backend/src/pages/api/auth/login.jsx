import { setCors, handleOptions } from '../../../lib/cors.jsx';
import { loginSchema } from '../../../validators/auth.schema.jsx';
import { findUserByEmail } from '../../../services/user.service.jsx';
import { comparePassword } from '../../../lib/hash.jsx';
import { signToken } from '../../../lib/auth.jsx';

export default async function handler(req, res) {
  setCors(res);
  if (handleOptions(req, res)) return;

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, message: 'Method Not Allowed' });
  }

  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, message: 'Invalid data', errors: parsed.error.flatten() });
  }

  const { email, password } = parsed.data;
  const user = await findUserByEmail(email);
  if (!user) {
    return res.status(401).json({ ok: false, message: 'Invalid email or password' });
  }

  const ok = await comparePassword(password, user.password);
  if (!ok) {
    return res.status(401).json({ ok: false, message: 'Invalid email or password' });
  }

  const token = signToken({ id: user.id, email: user.email, role: user.role, name: user.name });

  return res.status(200).json({ ok: true, token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
}
