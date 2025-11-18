import { BASE_URL } from "./config.ts";
import type { Worker } from "../model/Worker.ts";

export const fetchWorker = async (workerId: string): Promise<Worker> => {
  const response = await fetch(`${BASE_URL}/worker/${workerId}/profile`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const responseJson = await response.json();

  return {
    id: workerId,
    firstName: responseJson.firstName,
    lastName: responseJson.lastName,
  } as Worker;
};
