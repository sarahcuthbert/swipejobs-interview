import JobCardSection from "./JobCardSection.tsx";
import { FaTools } from "react-icons/fa";
import { List } from "@chakra-ui/react";

type RequirementsProps = {
  requirements: string[];
};

const Requirements = ({ requirements }: RequirementsProps) => {
  return (
    <JobCardSection
      title="Requirements"
      icon={<FaTools />}
      body={
        <List.Root variant="plain">
          {requirements.map((requirement) => (
            <List.Item textStyle="sm" key={requirement}>
              - {requirement}
            </List.Item>
          ))}
        </List.Root>
      }
    />
  );
};

export default Requirements;
