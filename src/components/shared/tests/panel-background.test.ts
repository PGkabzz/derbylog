import { describe, expect, test } from "vitest";
import { panelBackground } from "../panel-background";

describe("panelBackground", () => {
  test("uses the main and second colour of one school", () => {
    const background = panelBackground(["#111111", "#222222", "#333333"]);

    expect(background).toContain("#111111");
    expect(background).toContain("#222222");
    expect(background).not.toContain("#333333");
  });

  test("uses the main colour of both schools for a fixture", () => {
    const background = panelBackground(["#111111"], ["#444444"]);

    expect(background).toContain("#111111");
    expect(background).toContain("#444444");
  });
});
