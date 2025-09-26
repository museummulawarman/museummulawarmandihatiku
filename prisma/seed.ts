import { PrismaClient, Role } from "@prisma/client";
import { hash } from "bcryptjs"; // lebih ringan di Vercel

const prisma = new PrismaClient();

async function main() {
  const adminEmail = "admin@mulawarman.museum";
  const password = await hash("admin123", 10);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      name: "Admin",
      password,
      role: Role.ADMIN,
    },
  });

  await prisma.category.upsert({
    where: { slug: "umum" },
    update: {},
    create: { name: "Umum", slug: "umum" },
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
