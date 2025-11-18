import { describe, test, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithChakra } from "../../../testHelpers.tsx";
import ReportTo from "./ReportTo.tsx";
import { formatPhoneNumber } from "../../../helpers/phoneFormatter.ts";

vi.mock("../../../helpers/phoneFormatter", () => ({
  formatPhoneNumber: vi.fn(),
}));

describe("ReportTo", () => {
  test("renders name and formatted phone number", () => {
    const mockFormattedPhoneNumber = "(080) 090 900";
    vi.mocked(formatPhoneNumber).mockReturnValue(mockFormattedPhoneNumber);
    const reportTo = {
      name: "John Smith",
      phone: "019770700",
    };

    renderWithChakra(<ReportTo reportTo={reportTo} />);

    expect(screen.getByText(`John Smith ${mockFormattedPhoneNumber}`)).toBeInTheDocument();
  });

  test("renders only name if no phone number", () => {
    vi.mocked(formatPhoneNumber).mockReturnValue(undefined);
    const reportTo = {
      name: "Judy Smith",
    };

    renderWithChakra(<ReportTo reportTo={reportTo} />);

    expect(screen.getByText(`Judy Smith`)).toBeInTheDocument();
  });
});
