import { describe, expect, test } from "vitest";
import { schoolColours } from "../colours";
import { sampleSchool } from "./sample-school";

describe("schoolColours", () => {
  test("gives the colours in order: main, second, third", () => {
    expect(schoolColours(sampleSchool)).toEqual([
      "#000000",
      "#FF0000",
      "#FFFFFF",
    ]);
  });

  test("leaves out the third colour when a school has only two", () => {
    const school = { ...sampleSchool, thirdColour: null };

    expect(schoolColours(school)).toEqual(["#000000", "#FF0000"]);
  });
});
