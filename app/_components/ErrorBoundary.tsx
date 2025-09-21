"use client";

import React, { Component, ErrorInfo, ReactNode } from 'react';
import {
  Box,
  VStack,
  Heading,
  Text,
  Button,
  Container,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
} from '@chakra-ui/react';
import { logger } from '@/lib/logger';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
  errorInfo?: ErrorInfo;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log the error to our logging service
    logger.error('Error Boundary caught an error', {
      error: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
    });

    this.setState({
      error,
      errorInfo,
    });
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: undefined, errorInfo: undefined });
  };

  render() {
    if (this.state.hasError) {
      // Custom fallback UI
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Default fallback UI
      return (
        <Container maxW="container.md" py={8}>
          <VStack spacing={6} align="center">
            <Alert status="error" borderRadius="lg">
              <AlertIcon />
              <Box>
                <AlertTitle>Une erreur s&apos;est produite</AlertTitle>
                <AlertDescription>
                  Désolé, quelque chose s&apos;est mal passé. Veuillez réessayer.
                </AlertDescription>
              </Box>
            </Alert>

            <VStack spacing={4} textAlign="center">
              <Heading size="lg" color="gray.800">
                Oops! Quelque chose s&apos;est mal passé
              </Heading>
              <Text color="gray.600" maxW="md">
                Nous avons rencontré une erreur inattendue. Notre équipe a été notifiée 
                et travaille à résoudre le problème.
              </Text>
            </VStack>

            <VStack spacing={3}>
              <Button
                colorScheme="pink"
                onClick={this.handleRetry}
                size="lg"
              >
                Réessayer
              </Button>
              <Button
                variant="outline"
                onClick={() => window.location.href = '/'}
                size="md"
              >
                Retour à l&apos;accueil
              </Button>
            </VStack>

            {/* Show error details in development */}
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <Box
                mt={6}
                p={4}
                bg="gray.100"
                borderRadius="md"
                w="full"
                maxW="2xl"
              >
                <Text fontSize="sm" fontWeight="bold" mb={2}>
                  Détails de l&apos;erreur (développement uniquement):
                </Text>
                <Text fontSize="xs" fontFamily="mono" whiteSpace="pre-wrap">
                  {this.state.error.message}
                </Text>
                {this.state.error.stack && (
                  <Text fontSize="xs" fontFamily="mono" whiteSpace="pre-wrap" mt={2}>
                    {this.state.error.stack}
                  </Text>
                )}
              </Box>
            )}
          </VStack>
        </Container>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
