import type { Fixture } from "../queries";

// A made-up fixture for tests. Change only the fields a test is about.
export const sampleFixture: Fixture = {
  id: "1",
  startDate: new Date("2027-05-14"),
  endDate: new Date("2027-05-15"),
  isNeutral: false,
  homeSchool: { name: "Home College", slug: "home-college", badgePath: null },
  awaySchool: { name: "Away High", slug: "away-high", badgePath: null },
  matches: [{ homeTeam: { sport: { name: "Rugby" } } }],
};
