import { BASE_URL } from "./config.ts";
import type { Job } from "../model/Job.ts";

export const fetchWorkersJobs = async (workerId: string): Promise<Job[]> => {
  const response = await fetch(`${BASE_URL}/worker/${workerId}/matches`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return (await response.json()) as Job[];
};

export const acceptJob = async (workerId: string, jobId: string) => {
  try {
    const response = await fetch(`${BASE_URL}/worker/${workerId}/job/${jobId}/accept`);
    if (!response.ok) {
      return {
        success: false,
        message: "An error occurred accepting the job. Please try again",
      };
    }
    return response.json();
  } catch {
    return false;
  }
};

export const rejectJob = async (workerId: string, jobId: string) => {
  try {
    const response = await fetch(`${BASE_URL}/worker/${workerId}/job/${jobId}/reject`);
    if (!response.ok) {
      return {
        success: false,
        message: "An error occurred rejecting the job. Please try again",
      };
    }
    return response.json();
  } catch {
    return false;
  }
};
