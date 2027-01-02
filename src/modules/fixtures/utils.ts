import type { Fixture } from "./queries";

// The other school in a fixture, and where our school plays.
export function opponent(fixture: Fixture, slug: string) {
  const isHome = fixture.homeSchool.slug === slug;
  const school = isHome ? fixture.awaySchool : fixture.homeSchool;

  if (fixture.isNeutral) {
    return { school, place: "Neutral" };
  }

  return { school, place: isHome ? "Home" : "Away" };
}
