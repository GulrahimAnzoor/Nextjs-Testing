import { getTokenFromRequest, verifyToken } from '../lib/auth.jsx';

export function requireAuth(handler) {
  return async function wrapped(req, res) {
    const token = getTokenFromRequest(req);
    if (!token) {
      return res.status(401).json({ ok: false, message: 'Unauthorized' });
    }
    try {
      const payload = verifyToken(token);
      req.user = payload;
      return handler(req, res);
    } catch {
      return res.status(401).json({ ok: false, message: 'Invalid token' });
    }
  };
}
