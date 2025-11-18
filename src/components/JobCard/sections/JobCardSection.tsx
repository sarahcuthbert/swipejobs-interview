import { type ReactElement } from "react";
import { Box, HStack, Icon, Stack, Text } from "@chakra-ui/react";

type JobCardSectionProps = {
  title: string;
  icon: ReactElement;
  body: ReactElement | ReactElement[];
};

const JobCardSection = ({ title, icon, body }: JobCardSectionProps) => {
  return (
    <Box>
      <HStack>
        <Icon size="md" color="black" mr={2}>
          {icon}
        </Icon>
        <Stack gap="0.5">
          <Text fontWeight="bold" color="black" textStyle="sm">
            {title}
          </Text>
          {body}
        </Stack>
      </HStack>
    </Box>
  );
};

export default JobCardSection;
