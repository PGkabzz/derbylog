import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { SchoolFixtures } from "../components/school-fixtures/school-fixtures";
import { sampleFixture } from "./sample-fixture";

// A test has no database, so this stands in for the real query.
vi.mock("../queries", () => ({
  getFixturesBySchool: async () => [
    sampleFixture,
    { ...sampleFixture, id: "2" },
  ],
}));

// The filters read the address bar, which a test does not have either.
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn() }),
  usePathname: () => "/schools/home-college",
  useSearchParams: () => new URLSearchParams("tab=fixtures"),
}));

afterEach(cleanup);

test("SchoolFixtures shows one card for each fixture", async () => {
  render(await SchoolFixtures({ slug: "home-college" }));

  expect(screen.queryAllByRole("listitem")).toHaveLength(2);
});
