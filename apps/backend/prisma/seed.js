import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const fiction = await prisma.category.upsert({
    where: { name: 'Fiction' },
    update: {},
    create: { name: 'Fiction' }
  });

  await prisma.book.upsert({
    where: { id: 1 },
    update: {},
    create: {
      title: 'Sample Book',
      author: 'Unknown',
      description: 'This is a sample book created by seed.',
      categoryId: fiction.id
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log('Seed done');
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
