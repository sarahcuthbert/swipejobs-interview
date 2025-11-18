import JobCardSection from "./JobCardSection.tsx";
import { Text } from "@chakra-ui/react";
import { FaLocationDot } from "react-icons/fa6";

type LocationProps = {
  address: {
    formattedAddress: string;
  };
  milesToTravel?: number;
};

const Location = ({ address, milesToTravel }: LocationProps) => {
  return (
    <JobCardSection
      title="Location"
      icon={<FaLocationDot />}
      body={
        <>
          <Text textStyle="sm">{address.formattedAddress}</Text>
          {milesToTravel && (
            <Text textStyle="2xs"> {milesToTravel} miles from your job search location</Text>
          )}
        </>
      }
    />
  );
};

export default Location;
