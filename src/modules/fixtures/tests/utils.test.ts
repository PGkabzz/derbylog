import { describe, expect, test } from "vitest";
import { opponent } from "../utils";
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
