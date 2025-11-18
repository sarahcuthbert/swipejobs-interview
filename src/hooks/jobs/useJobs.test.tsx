import { renderHook, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { useJobs } from "./useJobs.tsx";
import { act, type ReactNode } from "react";
import { mockJob } from "../../testHelpers.tsx";
import { fetchWorkersJobs } from "../../api/job.ts";
import { JobsProvider } from "./JobsProvider.tsx";

vi.mock("../../api/job.ts", () => ({
  fetchWorkersJobs: vi.fn(),
}));

const wrapper = ({ children }: { children: ReactNode }) => (
  <JobsProvider workerId="000-aaaa">{children}</JobsProvider>
);

describe("useJobs", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("should throw an error if used outside JobsProvider", () => {
    expect(() => renderHook(() => useJobs())).toThrow("useJobs must be used inside a JobsProvider");
  });

  describe("JobsProvider", () => {
    it("should initially be in a loading state with no data", async () => {
      vi.mocked(fetchWorkersJobs).mockResolvedValue([mockJob]);

      const { result } = renderHook(() => useJobs(), { wrapper });

      await waitFor(() => {
        expect(result.current.isLoading).toBe(true);
        expect(result.current.jobs).toBeUndefined();
        expect(result.current.error).toBeNull();
        expect(result.current.selectedJobIndex).toBe(0);
      });
    });

    it("should fetch and update jobs state on successful API call", async () => {
      vi.mocked(fetchWorkersJobs).mockResolvedValue([mockJob]);

      const { result } = renderHook(() => useJobs(), { wrapper });

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
        expect(result.current.jobs).toEqual([mockJob]);
        expect(result.current.error).toBeNull();
        expect(result.current.selectedJobIndex).toBe(0);
      });
    });

    it("should update error state on failed API call", async () => {
      vi.mocked(fetchWorkersJobs).mockRejectedValue(new Error("API failed"));

      const { result } = renderHook(() => useJobs(), { wrapper });

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
        expect(result.current.jobs).toBeUndefined();
        expect(result.current.error).toBe("Failed to fetch user");
        expect(result.current.selectedJobIndex).toBe(0);
      });
    });

    it("should allow updating selectedJobIndex", async () => {
      vi.mocked(fetchWorkersJobs).mockResolvedValue([mockJob]);

      const { result } = renderHook(() => useJobs(), { wrapper });
      await waitFor(() => expect(result.current.isLoading).toBe(false));

      act(() => result.current.setSelectedJobIndex(5));
      await waitFor(() => {
        expect(result.current.selectedJobIndex).toBe(5);
      });
    });
  });
});
