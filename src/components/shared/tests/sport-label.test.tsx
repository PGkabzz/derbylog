import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test } from "vitest";
import { SportLabel } from "../sport-label";

afterEach(cleanup);

describe("SportLabel", () => {
  test.each(["Rugby", "Hockey", "Tennis"])("shows %s with an icon", (name) => {
    render(<SportLabel name={name} />);

    expect(screen.getByText(name).querySelector("svg")).not.toBeNull();
  });

  test("shows only the name when a sport has no icon", () => {
    render(<SportLabel name="Chess" />);

    expect(screen.getByText("Chess").querySelector("svg")).toBeNull();
  });
});
