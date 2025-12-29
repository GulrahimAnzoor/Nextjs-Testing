import { prisma } from '../lib/prisma.jsx';

export async function listBooks({ q } = {}) {
  if (!q) return prisma.book.findMany({ orderBy: { createdAt: 'desc' } });

  const query = String(q);
  return prisma.book.findMany({
    where: {
      OR: [
        { title: { contains: query, mode: 'insensitive' } },
        { author: { contains: query, mode: 'insensitive' } }
      ]
    },
    orderBy: { createdAt: 'desc' }
  });
}

export async function getBook(id) {
  return prisma.book.findUnique({
    where: { id },
    include: {
      category: true,
      reviews: { include: { user: { select: { id: true, name: true } } }, orderBy: { createdAt: 'desc' } }
    }
  });
}

export async function createBook(data) {
  return prisma.book.create({ data });
}

export async function updateBook(id, data) {
  return prisma.book.update({ where: { id }, data });
}

export async function deleteBook(id) {
  return prisma.book.delete({ where: { id } });
}
