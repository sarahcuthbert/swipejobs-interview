import { createContext } from "react";
import type { Job } from "../../model/Job.ts";

type JobsContextType = {
  jobs?: Job[];
  selectedJobIndex: number;
  setSelectedJobIndex: (i: number | ((prev: number) => number)) => void;
  isLoading: boolean;
  error: string | null;
};

export const JobsContext = createContext<JobsContextType | undefined>(undefined);
