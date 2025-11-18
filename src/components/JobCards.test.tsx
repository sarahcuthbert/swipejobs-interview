import { describe, test, expect, vi, beforeEach } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithChakra, mockJob } from "../testHelpers.tsx";
import JobCards from "./JobCards.tsx";

vi.mock("./JobCard/JobCard.tsx", () => ({
  default: () => <div data-testid="JobCard"></div>,
}));
vi.mock("./NoJobs.tsx", () => ({
  default: () => <div data-testid="NoJobs"></div>,
}));

const mockUseJobs = vi.fn();
vi.mock("../hooks/jobs/useJobs.tsx", () => ({
  useJobs: () => mockUseJobs(),
}));

describe("JobCards", () => {
  beforeEach(() => vi.clearAllMocks());

  test("renders Spinner when loading", () => {
    mockUseJobs.mockReturnValue({ jobs: [], selectedJobIndex: 0, isLoading: true, error: null });

    renderWithChakra(<JobCards />);

    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  test("renders error alert when there is an error", () => {
    mockUseJobs.mockReturnValue({
      jobs: [],
      selectedJobIndex: 0,
      isLoading: false,
      error: "Failed",
    });

    renderWithChakra(<JobCards />);

    expect(screen.getByText("There was an error getting your matches")).toBeInTheDocument();
  });

  test("renders NoJobs when jobs array is empty", () => {
    mockUseJobs.mockReturnValue({ jobs: [], selectedJobIndex: 0, isLoading: false, error: null });

    renderWithChakra(<JobCards />);

    expect(screen.getByTestId("NoJobs")).toBeInTheDocument();
  });

  test("renders NoJobs when selectedJobIndex is out of bounds", () => {
    mockUseJobs.mockReturnValue({
      jobs: [mockJob],
      selectedJobIndex: 1,
      isLoading: false,
      error: null,
    });

    renderWithChakra(<JobCards />);

    expect(screen.getByTestId("NoJobs")).toBeInTheDocument();
  });

  test("renders JobCard when jobs exist and selectedJobIndex is valid", () => {
    mockUseJobs.mockReturnValue({
      jobs: [mockJob],
      selectedJobIndex: 0,
      isLoading: false,
      error: null,
    });

    renderWithChakra(<JobCards />);

    expect(screen.getByTestId("JobCard")).toBeInTheDocument();
  });
});
