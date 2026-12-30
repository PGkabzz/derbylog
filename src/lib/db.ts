import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

// Only code inside src/modules may import this file (ADR-0005)
function createClient() {
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
  return new PrismaClient({ adapter });
}

// In dev, Next.js reloads files on every save. Keep one client, so we don't
// open a new database connection each time.
const globalForDb = globalThis as unknown as {
  db?: ReturnType<typeof createClient>;
};

export const db = globalForDb.db ?? createClient();

if (process.env.NODE_ENV !== "production") globalForDb.db = db;
