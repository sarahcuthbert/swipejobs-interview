import { describe, test, expect, vi, beforeEach } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithChakra, mockJob } from "../../testHelpers.tsx";
import JobCard from "./JobCard.tsx";
import type { Job } from "../../model/Job.ts";

vi.mock("./Highlights.tsx", () => ({
  default: () => <div data-testid="Highlights"></div>,
}));

vi.mock("./sections/Shifts.tsx", () => ({
  default: () => <div data-testid="Shifts" />,
}));

vi.mock("./sections/Location.tsx", () => ({
  default: () => <div data-testid="Location" />,
}));

vi.mock("./sections/Requirements.tsx", () => ({
  default: () => <div data-testid="Requirements" />,
}));

vi.mock("./sections/ReportTo.tsx", () => ({
  default: () => <div data-testid="ReportTo" />,
}));

vi.mock("./Actions.tsx", () => ({
  default: () => <div data-testid="Actions" />,
}));

describe("JobCard", () => {
  beforeEach(() => vi.clearAllMocks());

  test("renders job card with title, company name, image, highlights, location and actions", () => {
    renderWithChakra(<JobCard job={mockJob} />);

    expect(screen.getByText("A Job Title")).toBeInTheDocument();
    expect(screen.getByText("A Company")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAttribute("src", "/imageUrl.png");
    expect(screen.getByTestId("Highlights")).toBeInTheDocument();
    expect(screen.getByTestId("Location")).toBeInTheDocument();
    expect(screen.getByTestId("Actions")).toBeInTheDocument();
  });

  test("renders conditional sections when present", () => {
    const jobWithData: Job = {
      ...mockJob,
      shifts: [{ startDate: "2019-09-04T12:00:00Z", endDate: "2019-09-04T21:00:00Z" }],
      requirements: ["Hard hat"],
    };

    renderWithChakra(<JobCard job={jobWithData} />);

    expect(screen.getByTestId("Shifts")).toBeInTheDocument();
    expect(screen.getByTestId("Requirements")).toBeInTheDocument();
    expect(screen.getByTestId("ReportTo")).toBeInTheDocument();
  });

  test("does not render empty conditional sections", () => {
    const noOptionalData = {
      ...mockJob,
      shifts: [],
      requirements: [],
      company: {
        ...mockJob.company,
        reportTo: undefined,
      },
    };

    renderWithChakra(<JobCard job={noOptionalData} />);

    expect(screen.queryByTestId("Shifts")).toBeNull();
    expect(screen.queryByTestId("Requirements")).toBeNull();
    expect(screen.queryByTestId("ReportTo")).toBeNull();
  });
});
