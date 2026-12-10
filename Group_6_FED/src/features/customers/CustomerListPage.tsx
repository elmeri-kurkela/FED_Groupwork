import { Box, Heading, Text } from '@chakra-ui/react';

export const CustomerListPage = () => {
  return (
    <Box p={6}>
      <Heading size="lg" mb={2}>
        Customer Management
      </Heading>
      <Text color="gray.600">
        Customer directory, search filters, and membership details will appear here.
      </Text>
    </Box>
  );
};