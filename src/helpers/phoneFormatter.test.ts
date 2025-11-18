import { describe, test, expect } from "vitest";
import { formatPhoneNumber } from "./phoneFormatter.ts";

describe("formatPhoneNumber", () => {
  test("formats a standard number", () => {
    expect(formatPhoneNumber("123456890")).toBe("(123) 456 890");
  });

  test("formats a 10 digit standard number", () => {
    expect(formatPhoneNumber("1234568901")).toBe("(123) 456 8901");
  });

  test("removes non-digit characters", () => {
    expect(formatPhoneNumber("(123) 456-78901")).toBe("(123) 456 78901");
    expect(formatPhoneNumber("123-456-7890")).toBe("(123) 456 7890");
  });

  test("returns undefined for undefined input", () => {
    expect(formatPhoneNumber(undefined)).toBeUndefined();
  });
});
