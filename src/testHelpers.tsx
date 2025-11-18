import { render, type RenderOptions } from "@testing-library/react";
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import type { ReactNode } from "react";
import type { Job } from "./model/Job.ts";

export const renderWithChakra = (children: ReactNode, options?: RenderOptions) => {
  return render(<ChakraProvider value={defaultSystem}>{children}</ChakraProvider>, options);
};

export const mockJob: Job = {
  branch: "Main branch",
  branchPhoneNumber: "000999000",
  jobTitle: { imageUrl: "/imageUrl.png", name: "A Job Title" },
  wagePerHourInCents: 0,
  jobId: "1111-bbbb",
  shifts: [],
  company: {
    name: "A Company",
    address: {
      formattedAddress: "123 Main Street, Chicago",
      zoneId: "America/Chicago",
    },
    reportTo: {
      name: "John Smith",
      phone: "080090090",
    },
  },
  requirements: [],
  milesToTravel: 5,
};
