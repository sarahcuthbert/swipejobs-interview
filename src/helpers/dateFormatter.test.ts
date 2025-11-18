import { describe, test, expect } from "vitest";
import { getFormattedDateRange } from "./dateFormatter.ts";

describe("getFormattedDateRange", () => {
  test("formats a date range correctly in America/Chicago", () => {
    const dates = {
      startDate: "2025-04-07T08:00:00Z",
      endDate: "2025-04-07T19:00:00Z",
    };

    const result = getFormattedDateRange(dates, "America/Chicago");
    expect(result).toEqual("APR 7, MON 3:00 AM - 2:00 PM CDT");
  });

  test("formats dates in different time zones", () => {
    const dates = {
      startDate: "2025-04-07T08:00:00Z",
      endDate: "2025-04-07T19:00:00Z",
    };

    const result = getFormattedDateRange(dates, "America/Los_Angeles");

    expect(result).toEqual("APR 7, MON 1:00 AM - 12:00 PM PDT");
  });

  test("formats multiple days correctly", () => {
    const dates = {
      startDate: "2025-04-07T20:00:00Z",
      endDate: "2025-04-08T08:00:00Z",
    };

    const result = getFormattedDateRange(dates, "America/Chicago");

    expect(result).toEqual("APR 7, MON 3:00 PM - 3:00 AM CDT");
  });
});
