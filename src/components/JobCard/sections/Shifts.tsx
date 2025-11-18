import JobCardSection from "./JobCardSection.tsx";
import { FaCalendarAlt } from "react-icons/fa";
import { Text } from "@chakra-ui/react";
import { getFormattedDateRange } from "../../../helpers/dateFormatter.ts";

type ShiftsProps = {
  shifts: {
    startDate: string;
    endDate: string;
  }[];
  timezoneId: string;
};

const Shifts = ({ shifts, timezoneId }: ShiftsProps) => {
  return (
    <JobCardSection
      title="Shift Dates"
      icon={<FaCalendarAlt />}
      body={shifts.map((shiftDates) => (
        <Text textStyle="sm" key={shiftDates.startDate}>
          {getFormattedDateRange(shiftDates, timezoneId)}
        </Text>
      ))}
    />
  );
};

export default Shifts;
