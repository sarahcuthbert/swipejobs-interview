import { type ReactNode, useEffect, useState } from "react";
import type { Worker } from "../../model/Worker.ts";
import { fetchWorker } from "../../api/worker.ts";
import { WorkerContext } from "./WorkerContext.tsx";

type WorkerProviderProps = {
  children: ReactNode | ReactNode[];
  workerId: string;
};

export const WorkerProvider = ({ children, workerId }: WorkerProviderProps) => {
  const [worker, setWorker] = useState<Worker>();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchWorker(workerId)
      .then(setWorker)
      .catch(() => setError("Failed to fetch worker"))
      .finally(() => setIsLoading(false));
  }, [workerId]);

  return (
    <WorkerContext.Provider
      value={{
        worker,
        isLoading,
        error,
      }}
    >
      {children}
    </WorkerContext.Provider>
  );
};
