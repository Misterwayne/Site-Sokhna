"use client";

import {
  Box,
  Button,
  VStack,
  HStack,
  Text,
  IconButton,
  useToast,
  Spinner,
  Center,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
} from '@chakra-ui/react';
import { DownloadIcon, ExternalLinkIcon } from '@chakra-ui/icons';
import { useState } from 'react';

interface PDFViewerProps {
  pdfUrl: string;
  title: string;
}

export default function PDFViewer({ pdfUrl, title }: PDFViewerProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const toast = useToast();

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = `${title}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({
      title: "Téléchargement démarré",
      description: "Le PDF va être téléchargé dans votre dossier de téléchargements.",
      status: "success",
      duration: 3000,
      isClosable: true,
    });
  };

  const handleOpenInNewTab = () => {
    window.open(pdfUrl, '_blank');
  };

  const handleLoad = () => {
    setIsLoading(false);
    setHasError(false);
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  return (
    <VStack spacing={4} w="full">
      {/* PDF Controls */}
      <HStack spacing={4} w="full" justify="space-between" flexWrap="wrap">
        <Text fontSize="lg" fontWeight="600" color="gray.700">
          Document PDF
        </Text>
        <HStack spacing={2}>
          <Button
            leftIcon={<DownloadIcon />}
            colorScheme="pink"
            variant="outline"
            size="sm"
            onClick={handleDownload}
          >
            Télécharger
          </Button>
          <IconButton
            aria-label="Ouvrir dans un nouvel onglet"
            icon={<ExternalLinkIcon />}
            colorScheme="pink"
            variant="outline"
            size="sm"
            onClick={handleOpenInNewTab}
          />
        </HStack>
      </HStack>

      {/* PDF Viewer Container */}
      <Box
        w="full"
        h={{ base: "500px", md: "700px", lg: "800px" }}
        borderRadius="xl"
        overflow="hidden"
        shadow="lg"
        bg="gray.50"
        position="relative"
      >
        {isLoading && (
          <Center h="full">
            <VStack spacing={4}>
              <Spinner size="xl" color="pink.500" thickness="4px" />
              <Text color="gray.600">Chargement du PDF...</Text>
            </VStack>
          </Center>
        )}

        {hasError && (
          <Center h="full" p={8}>
            <Alert
              status="error"
              variant="subtle"
              flexDirection="column"
              alignItems="center"
              justifyContent="center"
              textAlign="center"
              borderRadius="lg"
            >
              <AlertIcon boxSize="40px" mr={0} />
              <AlertTitle mt={4} mb={1} fontSize="lg">
                Erreur de chargement
              </AlertTitle>
              <AlertDescription maxWidth="sm">
                Impossible de charger le PDF. Vous pouvez essayer de le télécharger ou l&apos;ouvrir dans un nouvel onglet.
              </AlertDescription>
              <HStack mt={4} spacing={4}>
                <Button
                  leftIcon={<DownloadIcon />}
                  colorScheme="pink"
                  variant="solid"
                  size="sm"
                  onClick={handleDownload}
                >
                  Télécharger
                </Button>
                <Button
                  leftIcon={<ExternalLinkIcon />}
                  colorScheme="pink"
                  variant="outline"
                  size="sm"
                  onClick={handleOpenInNewTab}
                >
                  Ouvrir dans un nouvel onglet
                </Button>
              </HStack>
            </Alert>
          </Center>
        )}

        {/* PDF Embed */}
        <Box
          as="iframe"
          src={`${pdfUrl}#toolbar=1&navpanes=1&scrollbar=1`}
          w="full"
          h="full"
          border="none"
          onLoad={handleLoad}
          onError={handleError}
          display={isLoading || hasError ? 'none' : 'block'}
        />
      </Box>

      {/* Fallback message for mobile */}
      <Box display={{ base: 'block', md: 'none' }} w="full">
        <Alert status="info" borderRadius="lg">
          <AlertIcon />
          <Box>
            <AlertTitle>Affichage mobile</AlertTitle>
            <AlertDescription>
              Pour une meilleure expérience de lecture, téléchargez le PDF ou ouvrez-le dans un nouvel onglet.
            </AlertDescription>
          </Box>
        </Alert>
      </Box>
    </VStack>
  );
}
