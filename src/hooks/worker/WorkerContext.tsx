import type { Worker } from "../../model/Worker.ts";
import { createContext } from "react";

type WorkerContextType = {
  worker?: Worker;
  isLoading: boolean;
  error: string | null;
};

export const WorkerContext = createContext<WorkerContextType | undefined>(undefined);
