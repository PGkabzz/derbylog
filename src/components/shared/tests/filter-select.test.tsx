import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { FilterSelect } from "../filter-select";

const replace = vi.fn();

// A test has no address bar, so this stands in for the one of Next.js.
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace }),
  usePathname: () => "/schools/test-college",
  useSearchParams: () => new URLSearchParams("tab=fixtures&year=2026"),
}));

afterEach(cleanup);

const options = [
  { value: "2026", label: "2026" },
  { value: "2027", label: "2027" },
];

test("shows the choice that is in the address", () => {
  render(<FilterSelect label="Year" name="year" options={options} />);

  expect(screen.queryByRole("button", { name: "Year: 2026" })).not.toBeNull();
});

test("puts a new choice in the address and keeps the rest", () => {
  render(<FilterSelect label="Year" name="year" options={options} />);
  fireEvent.keyDown(screen.getByRole("button"), { key: "Enter" });
  fireEvent.click(screen.getByRole("menuitemradio", { name: "2027" }));

  expect(replace).toHaveBeenCalledWith(
    "/schools/test-college?tab=fixtures&year=2027",
    { scroll: false },
  );
});
