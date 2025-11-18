import { describe, test, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import Shifts from "./Shifts";
import { getFormattedDateRange } from "../../../helpers/dateFormatter";
import { renderWithChakra } from "../../../testHelpers.tsx";

const MOCK_FORMATTED_DATE = "SEP 4, 2025 9:00AM - 14:00PM PDT";

vi.mock("../../../helpers/dateFormatter", () => ({
  getFormattedDateRange: vi.fn(() => MOCK_FORMATTED_DATE),
}));

describe("Shifts", () => {
  const timezoneId = "America/Chicago";
  const shifts = [
    { startDate: "2025-01-01T08:00:00Z", endDate: "2025-01-01T15:00:00Z" },
    { startDate: "2025-01-02T09:00:00Z", endDate: "2025-01-02T18:00:00Z" },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("renders a line for each shift", () => {
    renderWithChakra(<Shifts shifts={shifts} timezoneId={timezoneId} />);
    expect(screen.getAllByText(MOCK_FORMATTED_DATE)).toHaveLength(2);
  });

  test("calls getFormattedDateRange for each shift with timezone", () => {
    renderWithChakra(<Shifts shifts={shifts} timezoneId={timezoneId} />);

    expect(getFormattedDateRange).toHaveBeenCalledTimes(2);
    expect(getFormattedDateRange).toHaveBeenCalledWith(shifts[0], timezoneId);
    expect(getFormattedDateRange).toHaveBeenCalledWith(shifts[1], timezoneId);
  });
});
