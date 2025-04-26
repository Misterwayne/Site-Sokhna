// app/_components/ContactSection.tsx
"use client"; // <--- Mark this as a Client Component

import {
  Heading,
  Text,
  VStack,
  HStack,
  Box,
  Link,
  Icon,
  Stack,
} from '@chakra-ui/react';
import { PhoneIcon, EmailIcon, InfoIcon } from '@chakra-ui/icons'; // Icons can be imported here

export default function ContactSection() {
  // Define the primary color here or receive it as a prop if needed elsewhere
  const primaryColor = "pink.700"; // Match the color used in page.tsx

  return (
    <Box bg="gray.50" p={{ base: 6, md: 10 }} borderRadius="lg">
      <Heading as="h2" size="lg" mb={8} textAlign="center" color="gray.700">
        Contact & Lieux de Consultation
      </Heading>
      <Stack
        direction={{ base: 'column', lg: 'row' }}
        spacing={{ base: 8, lg: 10 }}
        justify="space-around"
        align="flex-start"
      >
        {/* --- General Contact --- */}
        <VStack align="flex-start" spacing={3}>
           <Heading as="h3" size="md" color={primaryColor} borderBottom="2px" borderColor={primaryColor} pb={1}>Contact Général</Heading>
           <HStack>
             <Icon as={PhoneIcon} color={primaryColor} />
             <Link href="tel:+33682322280">06 82 32 22 80</Link>
           </HStack>
           <HStack>
             <Icon as={EmailIcon} color={primaryColor} />
             <Link href="mailto:SO.FALL@WANADOO.FR" textTransform="lowercase">so.fall@wanadoo.fr</Link>
           </HStack>
        </VStack>

        {/* --- Cabinet Libéral --- */}
        <VStack align="flex-start" spacing={3}>
          <Heading as="h3" size="md" color={primaryColor} borderBottom="2px" borderColor={primaryColor} pb={1}>Cabinet Libéral</Heading>
          <HStack>
            <Icon as={InfoIcon} color={primaryColor} />
            <Text>32, Rue Notre-Dame-de-Nazareth <br /> 75003 Paris</Text>
          </HStack>
        </VStack>

        {/* --- Centre Monceau --- */}
        <VStack align="flex-start" spacing={3}>
          <Heading as="h3" size="md" color={primaryColor} borderBottom="2px" borderColor={primaryColor} pb={1}>Centre Monceau</Heading>
          <Text fontSize="sm" fontStyle="italic">Consultation d'évaluation et d'aide à parentalité</Text>
          <HStack>
            <Icon as={InfoIcon} color={primaryColor} />
            <Text>Centre Monceau <br/> 75009 Paris</Text>
          </HStack>
          <HStack>
            <Icon as={PhoneIcon} color={primaryColor} />
            <Link href="tel:+33153201150">01 53 20 11 50</Link>
          </HStack>
        </VStack>

        {/* --- Hôpital André-Grégoire --- */}
        <VStack align="flex-start" spacing={3}>
          <Heading as="h3" size="md" color={primaryColor} borderBottom="2px" borderColor={primaryColor} pb={1}>Hôpital André-Grégoire</Heading>
           <Text fontSize="sm" fontStyle="italic">Unité de Soins - Mutilations Sexuelles Féminines</Text>
          <HStack>
            <Icon as={InfoIcon} color={primaryColor} />
            <Text>93100 Montreuil</Text>
          </HStack>
          <HStack>
             <Icon as={PhoneIcon} color={primaryColor} />
             <Link href="tel:+33149203102">01 49 20 31 02 / 05</Link>
          </HStack>
        </VStack>
      </Stack>
    </Box>
  );
}