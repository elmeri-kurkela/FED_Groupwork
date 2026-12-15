import { Component, type ReactNode } from "react";
import { Button, Heading, Text, VStack } from "@chakra-ui/react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  private handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <VStack role="alert" gap="4" align="center" py="16" px="6">
          <Heading size="md">Something went wrong</Heading>
          <Text>An unexpected error occurred. Please try again.</Text>
          <Button onClick={this.handleRetry}>Try again</Button>
        </VStack>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
