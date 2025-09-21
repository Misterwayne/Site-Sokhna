"use client"; // Make Navbar a client component for potential future interactivity (menu button etc)

import { Box, Flex, Heading, Link as ChakraLink, Spacer, HStack } from '@chakra-ui/react';
import NextLink from 'next/link'; // Use Next.js Link for client-side navigation

export default function Navbar() {
  const primaryColor = "pink.700"; // Consistent color

  return (
    <Box bg="white" py={4} px={{ base: 4, md: 8 }} shadow="sm" position="sticky" top={0} zIndex="sticky">
      <Flex align="center" maxW="container.xl" mx="auto">
        {/* Site Title/Logo */}
           <ChakraLink href='/' _hover={{ textDecoration: 'none' }}>
              <Heading size="md" color={primaryColor}>
                 Sokhna Fall
              </Heading>
           </ChakraLink>

        <Spacer /> {/* Pushes navigation links to the right */}

        {/* Navigation Links */}
        <HStack spacing={{ base: 4, md: 8 }}>
             <ChakraLink href='/' fontWeight="medium" _hover={{ color: primaryColor }}>
                Accueil
             </ChakraLink>
             <ChakraLink href='/articles' fontWeight="medium" _hover={{ color: primaryColor }}>
                Articles
             </ChakraLink>
          {/* Add other links like Contact if needed */}
        </HStack>
      </Flex>
    </Box>
  );
}