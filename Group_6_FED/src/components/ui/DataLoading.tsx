import { Spinner, Text, VStack } from "@chakra-ui/react";

const DataLoading = () => (
  <VStack role="status" aria-live="polite" gap="3" py="16">
    <Spinner />
    <Text>Loading data…</Text>
  </VStack>
);

export default DataLoading;
