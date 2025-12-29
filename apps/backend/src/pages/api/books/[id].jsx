import { setCors, handleOptions } from '../../../lib/cors.jsx';
import { prisma } from '../../../lib/prisma.jsx';
import { bookUpdateSchema } from '../../../validators/book.schema.jsx';
import { getTokenFromRequest, verifyToken } from '../../../lib/auth.jsx';

export default async function handler(req, res) {
  setCors(res);
  if (handleOptions(req, res)) return;

  const id = Number(req.query.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ ok: false, message: 'Invalid id' });
  }

  if (req.method === 'GET') {
    const book = await prisma.book.findUnique({
      where: { id },
      include: { category: true, reviews: { include: { user: { select: { id: true, name: true } } }, orderBy: { createdAt: 'desc' } } }
    });
    if (!book) return res.status(404).json({ ok: false, message: 'Not found' });
    return res.status(200).json({ ok: true, data: book });
  }

  if (req.method === 'PUT') {
    const token = getTokenFromRequest(req);
    if (!token) return res.status(401).json({ ok: false, message: 'Unauthorized' });
    try {
      req.user = verifyToken(token);
    } catch {
      return res.status(401).json({ ok: false, message: 'Invalid token' });
    }

    const parsed = bookUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ ok: false, message: 'Invalid data', errors: parsed.error.flatten() });
    }

    const data = parsed.data;
    const updated = await prisma.book.update({
      where: { id },
      data: {
        ...data,
        publishedAt: data.publishedAt ? new Date(data.publishedAt) : undefined
      },
      include: { category: true }
    });

    return res.status(200).json({ ok: true, data: updated });
  }

  if (req.method === 'DELETE') {
    const token = getTokenFromRequest(req);
    if (!token) return res.status(401).json({ ok: false, message: 'Unauthorized' });
    try {
      req.user = verifyToken(token);
    } catch {
      return res.status(401).json({ ok: false, message: 'Invalid token' });
    }

    await prisma.book.delete({ where: { id } });
    return res.status(200).json({ ok: true });
  }

  return res.status(405).json({ ok: false, message: 'Method Not Allowed' });
}
