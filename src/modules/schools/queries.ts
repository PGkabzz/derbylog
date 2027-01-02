import "server-only";
import { db } from "@/lib/db";

export function getSchoolBySlug(slug: string) {
  return db.school.findUnique({
    where: { slug, status: "ACTIVE" },
    select: {
      name: true,
      shortName: true,
      foundedYear: true,
      province: true,
      town: true,
      badgePath: true,
      mainColour: true,
      secondColour: true,
      thirdColour: true,
      motto: true,
      website: true,
    },
  });
}

// The school that getSchoolBySlug gives back, for the props of components.
export type School = NonNullable<Awaited<ReturnType<typeof getSchoolBySlug>>>;
