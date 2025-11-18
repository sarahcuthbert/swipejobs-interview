import { Box, Flex, Text, Spinner, Image } from "@chakra-ui/react";
import { useWorker } from "../hooks/worker/useWorker.tsx";
import logo from "../assets/logo.png";

const Header = () => {
  const { worker, isLoading, error } = useWorker();

  return (
    <Box bg="black" w="100%" p="4" color="white">
      <Flex justifyContent="space-between" alignItems="center">
        <Image src={logo} alt="swipejobs" maxH="40px" />
        {isLoading ? (
          <Spinner role="status" />
        ) : error ? (
          <Text fontSize="md">{error}</Text>
        ) : (
          <Text fontSize="md">
            {worker?.firstName} {worker?.lastName}
          </Text>
        )}
      </Flex>
    </Box>
  );
};

export default Header;
