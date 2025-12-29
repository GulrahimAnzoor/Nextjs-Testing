import { setCors, handleOptions } from '../../../lib/cors.jsx';
import { prisma } from '../../../lib/prisma.jsx';
import { bookCreateSchema } from '../../../validators/book.schema.jsx';
import { getTokenFromRequest, verifyToken } from '../../../lib/auth.jsx';

export default async function handler(req, res) {
  setCors(res);
  if (handleOptions(req, res)) return;

  if (req.method === 'GET') {
    const q = req.query.q;
    if (!q) {
      const books = await prisma.book.findMany({ orderBy: { createdAt: 'desc' }, include: { category: true } });
      return res.status(200).json({ ok: true, data: books });
    }
    const books = await prisma.book.findMany({
      where: {
        OR: [
          { title: { contains: String(q), mode: 'insensitive' } },
          { author: { contains: String(q), mode: 'insensitive' } }
        ]
      },
      orderBy: { createdAt: 'desc' },
      include: { category: true }
    });
    return res.status(200).json({ ok: true, data: books });
  }

  if (req.method === 'POST') {
    // require auth for create
    const token = getTokenFromRequest(req);
    if (!token) return res.status(401).json({ ok: false, message: 'Unauthorized' });
    try {
      req.user = verifyToken(token);
    } catch {
      return res.status(401).json({ ok: false, message: 'Invalid token' });
    }

    const parsed = bookCreateSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ ok: false, message: 'Invalid data', errors: parsed.error.flatten() });
    }

    const data = parsed.data;
    const created = await prisma.book.create({
      data: {
        ...data,
        publishedAt: data.publishedAt ? new Date(data.publishedAt) : null
      },
      include: { category: true }
    });

    return res.status(201).json({ ok: true, data: created });
  }

  return res.status(405).json({ ok: false, message: 'Method Not Allowed' });
}
