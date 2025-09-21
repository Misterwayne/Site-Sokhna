import { Box, Text, Container, Link as ChakraLink, VStack, HStack } from '@chakra-ui/react';
import NextLink from 'next/link';

export default function Footer() {
  return (
    <Box bg="gray.100" color="gray.700" py={6} mt={16}> {/* Added margin-top */}
      <Container maxW="container.xl">
        <VStack spacing={3}>
           <Text textAlign="center" fontSize="sm" suppressHydrationWarning>
               © {new Date().getFullYear()} Sokhna Fall. Tous droits réservés.
           </Text>
           {/* Optional: Add quick links */}
           <HStack spacing={4}>
                    <ChakraLink href="/" fontSize="sm" _hover={{ textDecoration: 'underline' }}>Accueil</ChakraLink>

                    <ChakraLink href="/articles" fontSize="sm" _hover={{ textDecoration: 'underline' }}>Articles</ChakraLink>

                {/* Add other links like Mentions Légales if needed */}
           </HStack>
        </VStack>
      </Container>
    </Box>
  );
}