import JobCard from "./JobCard/JobCard.tsx";
import { useJobs } from "../hooks/jobs/useJobs.tsx";
import { Alert, Spinner } from "@chakra-ui/react";
import NoJobs from "./NoJobs.tsx";

const JobCards = () => {
  const { jobs, selectedJobIndex, isLoading, error } = useJobs();

  if (isLoading) {
    return <Spinner role="status" />;
  }
  if (error) {
    return (
      <Alert.Root status="error">
        <Alert.Indicator />
        <Alert.Title>There was an error getting your matches</Alert.Title>
      </Alert.Root>
    );
  }
  if (!jobs || jobs.length == 0 || !jobs[selectedJobIndex]) {
    return <NoJobs />;
  }

  return <JobCard job={jobs[selectedJobIndex]}></JobCard>;
};

export default JobCards;
