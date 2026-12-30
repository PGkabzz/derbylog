import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DIRECT_URL });
const db = new PrismaClient({ adapter });

async function main() {
  // your code goes here
  await db.school.create({
    data: {
      name: "Queen's College",
      shortName: "QC",
      slug: "queens-college",
    },
  });

  const schools = await db.school.findMany();
  console.log("Schools in the database:", schools);
}

main().finally(() => db.$disconnect());
