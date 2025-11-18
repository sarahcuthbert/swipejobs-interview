import { type ReactNode, useEffect, useState } from "react";
import type { Job } from "../../model/Job.ts";
import { fetchWorkersJobs } from "../../api/job.ts";
import { JobsContext as JobsContext1 } from "./JobsContext.tsx";

type JobsProviderProps = {
  children: ReactNode | ReactNode[];
  workerId: string;
};

export const JobsProvider = ({ children, workerId }: JobsProviderProps) => {
  const [jobs, setJobs] = useState<Job[]>();
  const [selectedJobIndex, setSelectedJobIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchWorkersJobs(workerId)
      .then(setJobs)
      .catch(() => setError("Failed to fetch user"))
      .finally(() => {
        setSelectedJobIndex(0);
        setIsLoading(false);
      });
  }, [workerId]);

  return (
    <JobsContext1 value={{ jobs, selectedJobIndex, setSelectedJobIndex, isLoading, error }}>
      {children}
    </JobsContext1>
  );
};
