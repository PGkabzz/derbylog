import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test } from "vitest";
import { sampleSchool } from "./sample-school";
import { AtAGlance } from "../components/overview/at-a-glance";

afterEach(cleanup);

describe("AtAGlance", () => {
  test("shows the motto", () => {
    render(<AtAGlance school={sampleSchool} />);

    expect(screen.queryByText("Always try")).not.toBeNull();
  });

  test("hides the motto row when a school has no motto", () => {
    render(<AtAGlance school={{ ...sampleSchool, motto: null }} />);

    expect(screen.queryByText("Motto")).toBeNull();
  });
});
