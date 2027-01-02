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

// The database saves only the day, so we read it in UTC. Else a date can move.
function format(date: Date, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-GB", {
    ...options,
    timeZone: "UTC",
  }).format(date);
}

// "Sat 15 May", "Fri 14 - Sat 15 May" or "Fri 31 July - Sat 1 August".
export function fixtureDates(start: Date, end: Date) {
  const startDay = format(start, { weekday: "short", day: "numeric" });
  const endDay = format(end, { weekday: "short", day: "numeric" });
  const startMonth = format(start, { month: "long" });
  const endMonth = format(end, { month: "long" });

  if (start.getTime() === end.getTime()) return `${endDay} ${endMonth}`;
  if (startMonth === endMonth) return `${startDay} - ${endDay} ${endMonth}`;

  return `${startDay} ${startMonth} - ${endDay} ${endMonth}`;
}

// The sports in a fixture, each one once: ["Rugby", "Hockey"].
export function sportNames(fixture: Fixture) {
  const names = fixture.matches.map((match) => match.homeTeam.sport.name);
  return [...new Set(names)];
}
