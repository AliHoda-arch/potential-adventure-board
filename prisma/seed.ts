import { PrismaClient, PostType } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.post.deleteMany();

  await prisma.post.createMany({
    data: [
      {
        title: "Experienced Carpenter Available",
        description:
          "Skilled carpenter available for furniture repair, doors, windows, and custom woodwork. Available for local projects.",
        type: PostType.SEEKING_WORK,
        location: "Bhadohi, Uttar Pradesh",
        phone: "9876543210",
        whatsappNumber: "919876543210",
      },
      {
        title: "Shop Helper Needed",
        description:
          "A local retail shop needs a reliable helper for customer support, stocking items, and basic shop work. Full-time role.",
        type: PostType.JOB,
        location: "Bhadohi, Uttar Pradesh",
        phone: "9876543210",
        whatsappNumber: "919876543210",
      },
    ],
  });

  console.log("Sample posts created.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });