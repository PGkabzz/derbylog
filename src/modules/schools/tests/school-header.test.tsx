import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test } from "vitest";
import { sampleSchool } from "./sample-school";
import { SchoolHeader } from "../components/school-header";

afterEach(cleanup);

describe("SchoolHeader", () => {
  test("shows the name, the year and the place", () => {
    render(<SchoolHeader school={sampleSchool} />);

    expect(screen.getByRole("heading").textContent).toBe("Test College");
    expect(screen.queryByText("Est. 1900")).not.toBeNull();
    expect(screen.queryByText("Komani, Eastern Cape")).not.toBeNull();
  });
});
