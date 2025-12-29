import { prisma } from '../lib/prisma.jsx';

export async function addReview({ userId, bookId, rating, comment }) {
  // one review per user per book (enforced by @@unique)
  return prisma.review.upsert({
    where: {
      userId_bookId: { userId, bookId }
    },
    update: { rating, comment },
    create: { userId, bookId, rating, comment }
  });
}

export async function listReviewsForBook(bookId) {
  return prisma.review.findMany({
    where: { bookId },
    include: { user: { select: { id: true, name: true } } },
    orderBy: { createdAt: 'desc' }
  });
}
