import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test } from "vitest";
import { PageTabs } from "../page-tabs";

const tabs = [
  { value: "overview", label: "Overview" },
  { value: "stats", label: "Stats" },
];

function openTab() {
  return screen.getByRole("link", { current: "page" }).textContent;
}

afterEach(cleanup);

describe("PageTabs", () => {
  test("marks the tab from the address as open", () => {
    render(<PageTabs label="School" tabs={tabs} active="stats" />);

    expect(openTab()).toBe("Stats");
  });

  test("opens the first tab when the address has an unknown one", () => {
    render(<PageTabs label="School" tabs={tabs} active="banana" />);

    expect(openTab()).toBe("Overview");
  });
});
