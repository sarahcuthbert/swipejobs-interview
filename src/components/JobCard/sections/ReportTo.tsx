import JobCardSection from "./JobCardSection.tsx";
import { FaUserCircle } from "react-icons/fa";
import { formatPhoneNumber } from "../../../helpers/phoneFormatter.ts";
import { Text } from "@chakra-ui/react";

type ReportToProps = {
  reportTo: {
    name: string;
    phone?: string;
  };
};

const ReportTo = ({ reportTo }: ReportToProps) => {
  return (
    <JobCardSection
      title="Report To"
      icon={<FaUserCircle />}
      body={
        <Text textStyle="sm">
          {reportTo.name} {formatPhoneNumber(reportTo.phone)}
        </Text>
      }
    />
  );
};

export default ReportTo;
