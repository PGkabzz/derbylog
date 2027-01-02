import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import { SchoolMenu } from "../components/school-menu";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function openMenu(website: string | null) {
  render(<SchoolMenu name="Test College" website={website} />);
  fireEvent.keyDown(screen.getByRole("button"), { key: "Enter" });
}

describe("SchoolMenu", () => {
  test("links to the website of the school", () => {
    openMenu("https://test.example");

    const link = screen.getByRole("menuitem", { name: "Visit website" });
    expect(link.getAttribute("href")).toBe("https://test.example");
  });

  test("leaves out the website when a school has none", () => {
    openMenu(null);

    expect(screen.queryByText("Visit website")).toBeNull();
  });

  test("copies the link when the device cannot share", async () => {
    const writeText = vi.fn(async () => {});
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    openMenu(null);
    fireEvent.click(screen.getByRole("menuitem", { name: "Share" }));

    expect(await screen.findByText("Link copied")).toBeDefined();
    expect(writeText).toHaveBeenCalledWith(window.location.href);
  });
});
