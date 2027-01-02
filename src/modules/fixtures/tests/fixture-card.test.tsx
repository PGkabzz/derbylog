import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test } from "vitest";
import { FixtureCard } from "../components/school-fixtures/fixture-card";
import { sampleFixture } from "./sample-fixture";

afterEach(cleanup);

describe("FixtureCard", () => {
  test("shows the dates, the other school, the sport and where we play", () => {
    render(<FixtureCard fixture={sampleFixture} slug="home-college" />);

    expect(screen.queryByText("Fri 14 - Sat 15 May")).not.toBeNull();
    expect(screen.queryByText("Away High")).not.toBeNull();
    expect(screen.queryByText("Rugby")).not.toBeNull();
    expect(screen.queryByText("Home")).not.toBeNull();
  });
});
