import 'dotenv/config';
import { PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient({
  datasourceUrl: process.env.DATABASE_URL,
});

async function main() {
  const password = await bcrypt.hash('demo123', 10);

  const users = [
    {
      full_name: 'Sales Demo',
      email: 'sales@demo.com',
      password_hash: password,
      role: UserRole.SALES,
    },
    {
      full_name: 'Warehouse Demo',
      email: 'warehouse@demo.com',
      password_hash: password,
      role: UserRole.WAREHOUSE,
    },
    {
      full_name: 'Admin Demo',
      email: 'admin@demo.com',
      password_hash: password,
      role: UserRole.ADMIN,
    },
  ];

  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: user,
    });
  }

  console.log('Seeded 3 demo users');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
