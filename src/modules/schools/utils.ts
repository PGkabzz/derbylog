import type { School } from "./queries";

// A school's colours in order: main, second, third. The third can be missing.
export function schoolColours(school: School) {
  return [school.mainColour, school.secondColour, school.thirdColour].filter(
    (colour) => colour !== null,
  );
}
