import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: {
    // Migrations use the direct address, the app uses DATABASE_URL (see src/lib/db.ts).
    // Not env("DIRECT_URL"), because CI has no database and must still run.
    url: process.env.DIRECT_URL ?? "",
  },
});
