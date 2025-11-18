import { Box, HStack, Stack, Text } from "@chakra-ui/react";
import { convertCentsToFormattedDollars } from "../../helpers/moneyFormatter.ts";

type HighlightsProps = {
  distanceMiles: number;
  hourlyRate: number;
};

const Highlights = ({ distanceMiles, hourlyRate }: HighlightsProps) => {
  const roundedMiles = Math.round(distanceMiles * 100) / 100;
  return (
    <HStack bg="#00d9a8" justify="space-between" px={4} py={2}>
      <Stack gap={0}>
        <Text fontWeight="bold" color="black" textStyle="2xs">
          Distance
        </Text>
        <Text fontWeight="bold" color="white" textStyle="2xl">
          {roundedMiles} miles
        </Text>
      </Stack>
      <Stack gap={0}>
        <Text fontWeight="bold" color="black" textStyle="2xs">
          Hourly rate
        </Text>
        <Text fontWeight="bold" color="white" textStyle="2xl">
          <Box as="sup" fontSize="sm" mr="0.5">
            $
          </Box>
          {convertCentsToFormattedDollars(hourlyRate)}
        </Text>
      </Stack>
    </HStack>
  );
};

export default Highlights;
