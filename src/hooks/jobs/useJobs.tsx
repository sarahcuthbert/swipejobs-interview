import { useContext } from "react";

import { JobsContext } from "./JobsContext.tsx";

export const useJobs = () => {
  const context = useContext(JobsContext);
  if (!context) {
    throw new Error("useJobs must be used inside a JobsProvider");
  }
  return context;
};
