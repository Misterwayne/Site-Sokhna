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
  Card,
  CardBody,
  SimpleGrid,
  Badge,
} from '@chakra-ui/react';
import { PhoneIcon, EmailIcon, InfoIcon } from '@chakra-ui/icons'; // Icons can be imported here

export default function ContactSection() {
  // Define the primary color here or receive it as a prop if needed elsewhere
  const primaryColor = "pink.700"; // Match the color used in page.tsx
  const cardBg = 'white'; // Static value for server component

  return (
    <Card bg={cardBg} shadow="xl" borderRadius="2xl" overflow="hidden">
      <CardBody p={{ base: 8, md: 12 }}>
        <VStack spacing={8}>
          <VStack spacing={4} textAlign="center">
            <Heading 
              as="h2" 
              size={{ base: "xl", md: "2xl" }} 
              color={primaryColor}
              fontWeight="600"
              letterSpacing="tight"
            >
              Contact & Lieux de Consultation
            </Heading>
            <Text fontSize="lg" color="gray.600" maxW="600px">
              Informations de contact et adresses des cabinets
            </Text>
          </VStack>
          <SimpleGrid
            columns={{ base: 1, md: 2, lg: 4 }}
            spacing={6}
            w="full"
          >
            {/* --- General Contact --- */}
            <Card
              bg="gray.50"
              borderRadius="xl"
              overflow="hidden"
              transition="all 0.3s ease"
              _hover={{
                transform: 'translateY(-4px)',
                shadow: 'lg',
                bg: 'white',
              }}
            >
              <CardBody p={6}>
                <VStack spacing={4} align="flex-start">
                  <Badge
                    colorScheme="pink"
                    variant="solid"
                    px={3}
                    py={1}
                    borderRadius="full"
                    fontSize="xs"
                    fontWeight="600"
                    textTransform="uppercase"
                  >
                    Contact Principal
                  </Badge>
                  <VStack align="flex-start" spacing={3} w="full">
                    <HStack>
                      <Icon as={PhoneIcon} color={primaryColor} boxSize={5} />
                      <Link 
                        href="tel:+33682322280"
                        fontSize="md"
                        fontWeight="600"
                        color="gray.700"
                        _hover={{ color: primaryColor }}
                      >
                        06 82 32 22 80
                      </Link>
                    </HStack>
                  </VStack>
                </VStack>
              </CardBody>
            </Card>

            {/* --- Cabinet Libéral --- */}
            <Card
              bg="gray.50"
              borderRadius="xl"
              overflow="hidden"
              transition="all 0.3s ease"
              _hover={{
                transform: 'translateY(-4px)',
                shadow: 'lg',
                bg: 'white',
              }}
            >
              <CardBody p={6}>
                <VStack spacing={4} align="flex-start">
                  <Badge
                    colorScheme="pink"
                    variant="solid"
                    px={3}
                    py={1}
                    borderRadius="full"
                    fontSize="xs"
                    fontWeight="600"
                    textTransform="uppercase"
                  >
                    Cabinet Libéral
                  </Badge>
                  <VStack align="flex-start" spacing={2} w="full">
                    <HStack align="flex-start">
                      <Icon as={InfoIcon} color={primaryColor} boxSize={5} mt={1} />
                      <Text fontSize="sm" color="gray.700" lineHeight="tall">
                        32, Rue Notre-Dame-de-Nazareth<br />
                        75003 Paris
                      </Text>
                    </HStack>
                  </VStack>
                </VStack>
              </CardBody>
            </Card>

            {/* --- Unité de soins des femmes excisées --- */}
            <Card
              bg="gray.50"
              borderRadius="xl"
              overflow="hidden"
              transition="all 0.3s ease"
              _hover={{
                transform: 'translateY(-4px)',
                shadow: 'lg',
                bg: 'white',
              }}
            >
              <CardBody p={6}>
                <VStack spacing={4} align="flex-start">
                  <Badge
                    colorScheme="pink"
                    variant="solid"
                    px={3}
                    py={1}
                    borderRadius="full"
                    fontSize="xs"
                    fontWeight="600"
                    textTransform="uppercase"
                  >
                    Hôpital Bicêtre
                  </Badge>
                  <Text fontSize="xs" fontStyle="italic" color="gray.600">
                    Unité de soins des femmes excisées - Service de Gynécologie - Obstétrique
                  </Text>
                  <VStack align="flex-start" spacing={3} w="full">
                    <HStack align="flex-start">
                      <Icon as={InfoIcon} color={primaryColor} boxSize={5} mt={1} />
                      <Text fontSize="sm" color="gray.700" lineHeight="tall">
                        Bâtiment de la maternité<br/>
                        Secteur violet - Porte 25<br/>
                        78, rue du Général Leclerc<br/>
                        94275 LE KREMLIN-BICETRE Cedex
                      </Text>
                    </HStack>
                    <HStack>
                      <Icon as={PhoneIcon} color={primaryColor} boxSize={5} />
                      <Text fontSize="sm" color="gray.700">
                        Standard 01 45 21 21 21
                      </Text>
                    </HStack>
                  </VStack>
                </VStack>
              </CardBody>
            </Card>

            {/* --- Familles et thérapies --- */}
            <Card
              bg="gray.50"
              borderRadius="xl"
              overflow="hidden"
              transition="all 0.3s ease"
              _hover={{
                transform: 'translateY(-4px)',
                shadow: 'lg',
                bg: 'white',
              }}
            >
              <CardBody p={6}>
                <VStack spacing={4} align="flex-start">
                  <Badge
                    colorScheme="pink"
                    variant="solid"
                    px={3}
                    py={1}
                    borderRadius="full"
                    fontSize="xs"
                    fontWeight="600"
                    textTransform="uppercase"
                  >
                    Familles et thérapies
                  </Badge>
                  <VStack align="flex-start" spacing={2} w="full">
                    <HStack align="flex-start">
                      <Icon as={InfoIcon} color={primaryColor} boxSize={5} mt={1} />
                      <Text fontSize="sm" color="gray.700" lineHeight="tall">
                        18 rue Jean Cousin<br/>
                        89100 Sens
                      </Text>
                    </HStack>
                  </VStack>
                </VStack>
              </CardBody>
            </Card>
          </SimpleGrid>
        </VStack>
      </CardBody>
    </Card>
  );
}