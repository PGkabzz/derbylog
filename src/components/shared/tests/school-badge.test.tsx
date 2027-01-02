import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import { SchoolBadge } from "../school-badge";

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});

describe("SchoolBadge", () => {
  test("shows the first letter when a school has no badge", () => {
    render(<SchoolBadge name="Test College" badgePath={null} />);

    expect(screen.queryByText("T")).not.toBeNull();
    expect(screen.queryByRole("img")).toBeNull();
  });

  test("shows the badge when a school has one", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://test.supabase.co");
    render(<SchoolBadge name="Test College" badgePath="badges/t.png" />);

    expect(screen.queryByAltText("Test College badge")).not.toBeNull();
  });
});
