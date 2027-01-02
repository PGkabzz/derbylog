import { describe, expect, test } from "vitest";
import { fixtureDates, opponent, sportNames } from "../utils";
import { sampleFixture } from "./sample-fixture";

describe("opponent", () => {
  test("gives the away school when we play at home", () => {
    const { school, place } = opponent(sampleFixture, "home-college");

    expect(school.name).toBe("Away High");
    expect(place).toBe("Home");
  });

  test("gives the home school when we play away", () => {
    const { school, place } = opponent(sampleFixture, "away-high");

    expect(school.name).toBe("Home College");
    expect(place).toBe("Away");
  });

  test("says Neutral when nobody plays at home", () => {
    const fixture = { ...sampleFixture, isNeutral: true };

    expect(opponent(fixture, "home-college").place).toBe("Neutral");
  });
});

describe("fixtureDates", () => {
  test.each([
    ["2027-05-15", "2027-05-15", "Sat 15 May"],
    ["2027-05-14", "2027-05-15", "Fri 14 - Sat 15 May"],
    ["2026-07-31", "2026-08-01", "Fri 31 July - Sat 1 August"],
  ])("from %s to %s gives %s", (start, end, text) => {
    expect(fixtureDates(new Date(start), new Date(end))).toBe(text);
  });
});

test("sportNames gives each sport once", () => {
  const rugby = { homeTeam: { sport: { name: "Rugby" } } };
  const hockey = { homeTeam: { sport: { name: "Hockey" } } };
  const fixture = { ...sampleFixture, matches: [rugby, rugby, hockey] };

  expect(sportNames(fixture)).toEqual(["Rugby", "Hockey"]);
});
