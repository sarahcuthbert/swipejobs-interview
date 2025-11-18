import { renderHook, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { useWorker } from "./useWorker.tsx";
import { fetchWorker } from "../../api/worker.ts";
import type { Worker } from "../../model/Worker.ts";
import type { ReactNode } from "react";
import { WorkerProvider } from "./WorkerProvider.tsx";

vi.mock("../../api/worker.ts", () => ({
  fetchWorker: vi.fn(),
}));

const mockWorker: Worker = {
  id: "1111-1111-aaaa",
  firstName: "John",
  lastName: "Smith",
};

const wrapper = ({ children }: { children: ReactNode }) => (
  <WorkerProvider workerId={mockWorker.id}>{children}</WorkerProvider>
);

describe("useWorker", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("should initially be in a loading state", async () => {
    vi.mocked(fetchWorker).mockResolvedValue(mockWorker);

    const { result } = renderHook(() => useWorker(), { wrapper });
    await waitFor(() => {
      expect(result.current.isLoading).toBe(true);
      expect(result.current.worker).toBeUndefined();
      expect(result.current.error).toBeNull();
    });
  });

  it("should fetch and update worker state on successful API call", async () => {
    vi.mocked(fetchWorker).mockResolvedValue(mockWorker);

    const { result } = renderHook(() => useWorker(), { wrapper });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
      expect(result.current.worker).toEqual(mockWorker);
      expect(result.current.error).toBeNull();
    });

    expect(vi.mocked(fetchWorker)).toHaveBeenCalledWith(mockWorker.id);
  });

  it("should update error state on failed API call", async () => {
    vi.mocked(fetchWorker).mockRejectedValue(new Error("Network error"));

    const { result } = renderHook(() => useWorker(), { wrapper });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
      expect(result.current.worker).toBeUndefined();
      expect(result.current.error).toBe("Failed to fetch worker");
    });
  });
});
