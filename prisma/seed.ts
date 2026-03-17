import { PrismaClient } from "@prisma/client";
import { blogSeed, destinationSeed, pageSeed, testimonialSeed, visaSeed } from "@/lib/data/seed-content";

const prisma = new PrismaClient();

async function main() {
  await prisma.pageContent.deleteMany();
  await prisma.visaCountry.deleteMany();
  await prisma.destination.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();

  await prisma.pageContent.createMany({ data: pageSeed });
  await prisma.visaCountry.createMany({ data: visaSeed });
  await prisma.destination.createMany({ data: destinationSeed });
  await prisma.blogPost.createMany({ data: blogSeed });
  await prisma.testimonial.createMany({ data: testimonialSeed });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
