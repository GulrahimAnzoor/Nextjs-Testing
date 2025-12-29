import { setCors, handleOptions } from '../../lib/cors.jsx';

export default function handler(req, res) {
  setCors(res);
  if (handleOptions(req, res)) return;

  res.status(200).json({ ok: true, name: 'library-backend', time: new Date().toISOString() });
}
