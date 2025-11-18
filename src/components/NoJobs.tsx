import { EmptyState, VStack } from "@chakra-ui/react";

const NoJobs = () => {
  return (
    <EmptyState.Root>
      <EmptyState.Content>
        <VStack textAlign="center">
          <EmptyState.Title>There are currently no jobs that match for you</EmptyState.Title>
          <EmptyState.Description>Please come back later.</EmptyState.Description>
        </VStack>
      </EmptyState.Content>
    </EmptyState.Root>
  );
};

export default NoJobs;
