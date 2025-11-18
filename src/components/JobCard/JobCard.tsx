import { Card, Center, Image, Stack, StackSeparator, Text } from "@chakra-ui/react";
import Highlights from "./Highlights.tsx";
import type { Job } from "../../model/Job.ts";
import ReportTo from "./sections/ReportTo.tsx";
import Requirements from "./sections/Requirements.tsx";
import Location from "./sections/Location.tsx";
import Shifts from "./sections/Shifts.tsx";
import Actions from "./Actions.tsx";

type JobCardProps = {
  job: Job;
};

const JobCard = ({ job }: JobCardProps) => {
  return (
    <Center p="4">
      <Card.Root size="md" overflow="hidden">
        <Image src={job.jobTitle.imageUrl} />
        <Card.Body gap="2" p={0}>
          <Card.Title px={4} py={1}>
            {job.jobTitle.name}
            <Text textStyle="sm" fontWeight="medium" color="black">
              {job.company.name}
            </Text>
          </Card.Title>
          <Highlights distanceMiles={job.milesToTravel} hourlyRate={job.wagePerHourInCents} />
          <Stack separator={<StackSeparator />} px={4} py={2}>
            {job.shifts && job.shifts.length > 0 && (
              <Shifts shifts={job.shifts} timezoneId={job.company.address.zoneId} />
            )}
            {<Location address={job.company.address} milesToTravel={job.milesToTravel} />}
            {job.requirements && job.requirements.length > 0 && (
              <Requirements requirements={job.requirements} />
            )}
            {job.company.reportTo && <ReportTo reportTo={job.company.reportTo} />}
          </Stack>
        </Card.Body>
        <Card.Footer gap="2" pt={2}>
          <Actions job={job} />
        </Card.Footer>
      </Card.Root>
    </Center>
  );
};

export default JobCard;
