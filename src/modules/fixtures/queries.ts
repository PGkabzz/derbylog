import "server-only";
import { db } from "@/lib/db";

// What the Fixture module will need
const schoolFields = {
  select: { name: true, slug: true, badgePath: true },
} as const;

export function getFixturesBySchool(slug: string) {
  return db.fixture.findMany({
    where: { OR: [{ homeSchool: { slug } }, { awaySchool: { slug } }] },
    orderBy: { startDate: "asc" },
    select: {
      id: true,
      startDate: true,
      endDate: true,
      isNeutral: true,
      homeSchool: schoolFields,
      awaySchool: schoolFields,
      // Each match knows its sport through the home team.
      matches: {
        select: {
          homeTeam: {
            select: {
              sport: {
                select: { name: true },
              },
            },
          },
        },
      },
    },
  });
}

export type Fixture = Awaited<ReturnType<typeof getFixturesBySchool>>[number];
