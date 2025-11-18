import { describe, test, expect, vi, beforeEach } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithChakra } from "../testHelpers.tsx";
import Header from "./Header.tsx";

const mockUseWorker = vi.fn();
vi.mock("../hooks/worker/useWorker.tsx", () => ({
  useWorker: () => mockUseWorker(),
}));

describe("Header", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("renders the logo", () => {
    mockUseWorker.mockReturnValue({ worker: null, isLoading: false, error: null });
    renderWithChakra(<Header />);

    expect(screen.getByAltText("swipejobs")).toBeInTheDocument();
  });

  test("shows spinner when loading", () => {
    mockUseWorker.mockReturnValue({ worker: null, isLoading: true, error: null });
    renderWithChakra(<Header />);

    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  test("shows error message when error occurs", () => {
    mockUseWorker.mockReturnValue({ worker: null, isLoading: false, error: "Failed to load" });
    renderWithChakra(<Header />);

    expect(screen.getByText("Failed to load")).toBeInTheDocument();
  });

  test("shows worker name when loaded", () => {
    mockUseWorker.mockReturnValue({
      worker: { firstName: "John", lastName: "Doe" },
      isLoading: false,
      error: null,
    });
    renderWithChakra(<Header />);

    expect(screen.getByText("John Doe")).toBeInTheDocument();
  });
});
