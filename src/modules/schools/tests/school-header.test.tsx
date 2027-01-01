import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import { sampleSchool } from "./sample-school";
import { SchoolHeader } from "../components/school-header";

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});

describe("SchoolHeader", () => {
  test("shows the name, the year and the place", () => {
    render(<SchoolHeader school={sampleSchool} />);

    expect(screen.getByRole("heading").textContent).toBe("Test College");
    expect(screen.queryByText("Est. 1900")).not.toBeNull();
    expect(screen.queryByText("Komani, Eastern Cape")).not.toBeNull();
  });

  test("shows the first letter when a school has no badge", () => {
    render(<SchoolHeader school={sampleSchool} />);

    expect(screen.queryByText("T")).not.toBeNull();
    expect(screen.queryByRole("img")).toBeNull();
  });

  test("shows the badge when a school has one", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://test.supabase.co");
    render(
      <SchoolHeader school={{ ...sampleSchool, badgePath: "badges/t.png" }} />,
    );

    expect(screen.queryByAltText("Test College badge")).not.toBeNull();
  });
});
