import { beforeEach, describe, expect, test, vi } from "vitest";
import { fireEvent, screen, waitFor } from "@testing-library/react";
import Actions from "./Actions";
import { acceptJob, rejectJob } from "../../api/job.ts";
import { mockJob, renderWithChakra } from "../../testHelpers.tsx";

vi.mock("../../api/job.ts", () => ({
  acceptJob: vi.fn(),
  rejectJob: vi.fn(),
}));

vi.mock("../../hooks/worker/useWorker.tsx", () => ({
  useWorker: () => ({
    worker: { id: "0000-aaaa" },
  }),
}));

vi.mock("../../hooks/jobs/useJobs.tsx", () => ({
  useJobs: () => ({
    setSelectedJobIndex: vi.fn(),
  }),
}));

describe("Actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("calls acceptJob and shows success dialog", async () => {
    vi.mocked(acceptJob).mockResolvedValue({ success: true });

    renderWithChakra(<Actions job={mockJob} />);

    fireEvent.click(screen.getByText("I'll Take It"));

    expect(acceptJob).toHaveBeenCalledWith("0000-aaaa", "1111-bbbb");

    await waitFor(() => {
      expect(screen.getByText("Successfully accepted job")).toBeInTheDocument();
    });
  });

  test("calls rejectJob and shows success dialog", async () => {
    vi.mocked(rejectJob).mockResolvedValue({ success: true });

    renderWithChakra(<Actions job={mockJob} />);

    fireEvent.click(screen.getByText("No Thanks"));

    expect(rejectJob).toHaveBeenCalledWith("0000-aaaa", "1111-bbbb");

    await waitFor(() => {
      expect(screen.getByText("Successfully rejected job")).toBeInTheDocument();
    });
  });

  test("shows error dialog if accept fails", async () => {
    vi.mocked(acceptJob).mockResolvedValue({ success: false, message: "Bad request" });

    renderWithChakra(<Actions job={mockJob} />);

    fireEvent.click(screen.getByText("I'll Take It"));

    await waitFor(() => {
      expect(screen.getByText("Bad request")).toBeInTheDocument();
    });
  });
});
