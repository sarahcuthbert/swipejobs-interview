import { describe, test, expect } from "vitest";
import { convertCentsToFormattedDollars } from "./moneyFormatter.ts";

describe("convertCentsToFormattedDollars", () => {
  test("converts cents value to dollar string", () => {
    const result = convertCentsToFormattedDollars(123);
    expect(result).toEqual("1.23");
  });

  test("converts cents value to dollar string for less than dollar", () => {
    const result = convertCentsToFormattedDollars(13);
    expect(result).toEqual("0.13");
  });

  test("converts 0 cents value to dollar string", () => {
    const result = convertCentsToFormattedDollars(0);
    expect(result).toEqual("0.00");
  });
});
