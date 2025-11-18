import { describe, test, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import { convertCentsToFormattedDollars } from "../../helpers/moneyFormatter.ts";
import { renderWithChakra } from "../../testHelpers.tsx";
import Highlights from "./Highlights.tsx";

vi.mock("../../helpers/moneyFormatter.ts", () => ({
  convertCentsToFormattedDollars: vi.fn(() => "12.30"),
}));

describe("Highlights ", () => {
  test("renders distance and hourly rate", () => {
    renderWithChakra(<Highlights distanceMiles={12.4} hourlyRate={123} />);

    expect(screen.getByText("12.4 miles")).toBeInTheDocument();
    expect(screen.getByText("12.30")).toBeInTheDocument();
    expect(vi.mocked(convertCentsToFormattedDollars)).toHaveBeenCalledWith(123);
  });

  test("shortens miles if longer than 2 decimal place", () => {
    renderWithChakra(<Highlights distanceMiles={12.4222} hourlyRate={123} />);

    expect(screen.getByText("12.42 miles")).toBeInTheDocument();
    expect(screen.getByText("12.30")).toBeInTheDocument();
    expect(vi.mocked(convertCentsToFormattedDollars)).toHaveBeenCalledWith(123);
  });
});
