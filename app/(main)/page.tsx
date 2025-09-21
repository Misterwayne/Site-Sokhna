
import fs from 'fs/promises'
import path from 'path';
import { logger } from '@/lib/logger';
import {
  Heading,
  Text,
  VStack,
  HStack,
  Image as ChakraImage, // Renamed to avoid conflict with NextImage
  SimpleGrid,
  Box,
  Link,
  Tag,
  Container,
  Icon,
  Divider, // To visually separate sections
  Stack, // More flexible layout component
  Card,
  CardBody,
  Badge,
  Flex,
  Center,
  Spacer,
  Button
} from '@chakra-ui/react';
import { FaPhone, FaMapMarkerAlt, FaExternalLinkAlt } from 'react-icons/fa';
import NextImage from 'next/image'; // Use next/image for optimization
import ContactSection from '../_components/ContactSection'; // Adjust path if necessary
import ButterflyAnimation from '../_components/ButterflyAnimation'; // Adjust path if necessary
// --- Data Interfaces (Good practice) ---
interface AccueilData {
  nom: string;
  prenom: string;
  qualites: string[];
}

interface Reference {
  id: number;
  name: string;
  title: string;
  logo: string;
  link: string;
}

interface Actualite {
  id: string;
  date: string;
  title: string;
  description: string;
}

// --- Helper function to read JSON data ---
async function getData<T>(fileName: string): Promise<T> {
  const filePath = path.join(process.cwd(), 'data', fileName);
  try {
    const fileContents = await fs.readFile(filePath, 'utf8');
    const data = JSON.parse(fileContents);
    return data;
  } catch (error) {
    logger.error(`Error reading data from ${fileName}`, error);
    throw new Error(`Could not read data file: ${fileName}`);
  }
}

// --- The Page Component ---
export default async function HomePage() {
  // Fetch data on the server
  const accueilData = await getData<AccueilData>('accueil.json');
  const references = await getData<Reference[]>('references.json');
  
  // Import Supabase functions
  const { getNews } = await import('@/lib/supabase');
  let actualites = await getNews();

  // Sort actualites by date (most recent first)
  actualites = actualites.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Define the primary color from the business card (approximate)
  const primaryColor = "pink.700"; // Adjust based on visual preference (e.g., pink.600, purple.600)

  // Define gradient backgrounds and colors (static values for server component)
  const bgGradient = 'pink.700';
  const cardBg = 'white';
  const shadowColor = 'rgba(0,0,0,0.1)';

  return (
    <Box 
      minH="100vh" 
      bg={bgGradient}
      css={{
        scrollSnapType: 'y mandatory',
        overflowY: 'scroll',
        height: '100vh',
      }}
    >
      <ButterflyAnimation count={6} maxCount={8} />
      <VStack spacing={0} align="stretch">

        {/* === Hero Section === */}
        <Box 
          minH="100vh" 
          display="flex" 
          alignItems="center" 
          justifyContent="center"
          css={{ scrollSnapAlign: 'start' }}
          px={{ base: 4, md: 8 }}
        >
          <Container maxW="container.xl">
            <Card
              bg={cardBg}
              shadow="2xl"
              borderRadius="3xl"
              overflow="hidden"
              position="relative"
              _before={{
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                bgGradient: 'linear(to-r, pink.400, purple.400, blue.400)',
              }}
            >
              <CardBody p={{ base: 8, md: 12, lg: 16 }}>
                <Stack
                  direction={{ base: 'column', lg: 'row' }}
                  spacing={{ base: 8, lg: 12 }}
                  align="center"
                  minH={{ base: 'auto', lg: '60vh' }}
                  justify="center"
                >
                  {/* Butterfly Image with enhanced styling */}
                  <Center
                    position="relative"
                    flexShrink={0}
                  >
                    <Box
                      position="relative"
                      borderRadius="full"
                      overflow="hidden"
                      boxSize={{ base: '220px', md: '280px', lg: '320px' }}
                      shadow="2xl"
                      _hover={{
                        transform: 'scale(1.05)',
                        transition: 'all 0.3s ease',
                      }}
                      transition="all 0.3s ease"
                    >
                      <NextImage
                        src="/logos/butterfly.png"
                        alt="Papillon bleu sur une fleur"
                        fill
                        style={{ objectFit: 'contain' }}
                        priority
                      />
                    </Box>
                    {/* Decorative elements */}
                    <Box
                      position="absolute"
                      top="-10px"
                      right="-10px"
                      w="40px"
                      h="40px"
                      borderRadius="full"
                      bg="pink.100"
                      opacity={0.7}
                    />
                    <Box
                      position="absolute"
                      bottom="-5px"
                      left="-5px"
                      w="25px"
                      h="25px"
                      borderRadius="full"
                      bg="purple.100"
                      opacity={0.5}
                    />
                  </Center>

                  {/* Name and Qualities with enhanced typography */}
                  <VStack 
                    spacing={6} 
                    align={{ base: 'center', lg: 'flex-start' }} 
                    textAlign={{ base: 'center', lg: 'left' }}
                    flex={1}
                  >
                    <VStack spacing={3} align={{ base: 'center', lg: 'flex-start' }}>
                      <Heading 
                        as="h1" 
                        size={{ base: '2xl', md: '3xl', lg: '4xl' }} 
                        color={primaryColor}
                        fontWeight="300"
                        letterSpacing="tight"
                        lineHeight="shorter"
                      >
                        {accueilData.prenom}
                      </Heading>
                      <Heading 
                        as="h1" 
                        size={{ base: 'xl', md: '2xl', lg: '3xl' }} 
                        color={primaryColor}
                        fontWeight="700"
                        letterSpacing="tight"
                        mt="-2"
                      >
                        {accueilData.nom}
                      </Heading>
                    </VStack>
                    
                    <Flex wrap="wrap" gap={3} justify={{ base: 'center', lg: 'flex-start' }}>
                      {accueilData.qualites.map((q, index) => (
                        <Badge 
                          key={index} 
                          px={4} 
                          py={2} 
                          borderRadius="full"
                          bg="pink.100"
                          color="pink.800"
                          fontSize="sm"
                          fontWeight="600"
                          textTransform="none"
                          _hover={{
                            bg: 'pink.200',
                            transform: 'translateY(-2px)',
                            transition: 'all 0.2s ease',
                          }}
                          transition="all 0.2s ease"
                        >
                          {q}
                        </Badge>
                      ))}
                    </Flex>
                    
                    <Text 
                      fontSize={{ base: 'lg', md: 'xl' }} 
                      color="gray.600" 
                      maxW="600px"
                      lineHeight="tall"
                      fontWeight="400"
                    >
                      Accompagnement psychothérapique individuel, de couple et de famille, supervisions, formations.
                    </Text>
                  </VStack>
                </Stack>
              </CardBody>
            </Card>
          </Container>
        </Box>

        {/* === Affiliations Section === */}
        <Box 
          minH="100vh" 
          display="flex" 
          alignItems="center" 
          justifyContent="center"
          css={{ scrollSnapAlign: 'start' }}
          px={{ base: 4, md: 8 }}
        >
          <Container maxW="container.xl">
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
                      Affiliations Professionnelles
                    </Heading>
                    <Text fontSize="lg" color="gray.600" maxW="600px">
                      Engagements et collaborations au service de la thérapie familiale et de la victimologie
                    </Text>
                  </VStack>
                  
                  <SimpleGrid
                    columns={{ base: 1, md: 2, lg: 4 }}
                    spacing={6}
                    w="full"
                  >
                    {references.map((ref) => (
                      <Card
                        key={ref.id}
                        bg="gray.50"
                        borderRadius="xl"
                        overflow="hidden"
                        transition="all 0.3s ease"
                        _hover={{
                          transform: 'translateY(-8px)',
                          shadow: '2xl',
                          bg: 'white',
                        }}
                        cursor={ref.link !== '#' ? 'pointer' : 'default'}
                      >
                        <Link
                          href={ref.link}
                          isExternal={ref.link !== '#'}
                          _hover={{ textDecoration: 'none' }}
                          aria-label={ref.name}
                        >
                          <CardBody p={6}>
                            <VStack spacing={4} align="center" textAlign="center">
                              <Box 
                                position="relative" 
                                width="120px" 
                                height="80px"
                                display="flex"
                                alignItems="center"
                                justifyContent="center"
                              >
                                <NextImage
                                  src={ref.logo}
                                  alt={ref.name}
                                  fill
                                  style={{ objectFit: 'contain' }}
                                />
                              </Box>
                              
                              <VStack spacing={2}>
                                <Text 
                                  fontSize="sm" 
                                  fontWeight="700" 
                                  color={primaryColor}
                                  textTransform="uppercase"
                                  letterSpacing="wide"
                                >
                                  {ref.title}
                                </Text>
                                <Text 
                                  fontSize="xs" 
                                  color="gray.600" 
                                  fontWeight="500"
                                  lineHeight="short"
                                >
                                  {ref.name}
                                </Text>
                              </VStack>
                            </VStack>
                          </CardBody>
                        </Link>
                      </Card>
                    ))}
                  </SimpleGrid>
                </VStack>
              </CardBody>
            </Card>
          </Container>
        </Box>

        {/* === Actualités Section === */}
        <Box 
          minH="100vh" 
          display="flex" 
          alignItems="center" 
          justifyContent="center"
          css={{ scrollSnapAlign: 'start' }}
          px={{ base: 4, md: 8 }}
        >
          <Container maxW="container.xl">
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
                      Actualités
                    </Heading>
                    <Text fontSize="lg" color="gray.600" maxW="600px">
                      Dernières nouvelles et informations importantes
                    </Text>
                  </VStack>
                  
                  <VStack spacing={6} align="stretch" w="full" maxW="800px">
                    {actualites.length > 0 ? (
                      actualites.map((actu) => (
                        <Card
                          key={actu.id}
                          bg="gray.50"
                          borderRadius="xl"
                          overflow="hidden"
                          transition="all 0.3s ease"
                          _hover={{
                            transform: 'translateY(-4px)',
                            shadow: 'lg',
                            bg: 'white',
                          }}
                          borderLeft="4px solid"
                          borderLeftColor={primaryColor}
                        >
                          <CardBody p={6}>
                            <VStack align="flex-start" spacing={3}>
                              <HStack justify="space-between" w="full" align="flex-start">
                                <Badge
                                  colorScheme="pink"
                                  variant="subtle"
                                  px={3}
                                  py={1}
                                  borderRadius="full"
                                  fontSize="xs"
                                  fontWeight="600"
                                >
                                  <span suppressHydrationWarning>
                                    {new Date(actu.date).toLocaleDateString('fr-FR', { 
                                      year: 'numeric', 
                                      month: 'long', 
                                      day: 'numeric' 
                                    })}
                                  </span>
                                </Badge>
                              </HStack>
                              
                              <Heading 
                                as="h3" 
                                size="md" 
                                color="gray.800"
                                fontWeight="600"
                                lineHeight="shorter"
                              >
                                {actu.title}
                              </Heading>
                              
                              <Text 
                                color="gray.600" 
                                fontSize="md"
                                lineHeight="tall"
                              >
                                {actu.description}
                              </Text>
                            </VStack>
                          </CardBody>
                        </Card>
                      ))
                    ) : (
                      <Card bg="gray.50" borderRadius="xl" p={8}>
                        <Text textAlign="center" color="gray.500" fontSize="lg">
                          Aucune actualité pour le moment.
                        </Text>
                      </Card>
                    )}
                  </VStack>
                </VStack>
              </CardBody>
            </Card>
          </Container>
        </Box>

        {/* === Contact Section === */}
        <Box 
          minH="100vh" 
          display="flex" 
          alignItems="center" 
          justifyContent="center"
          css={{ scrollSnapAlign: 'start' }}
          px={{ base: 4, md: 8 }}
        >
          <Container maxW="container.xl">
            <ContactSection />
          </Container>
        </Box>

      </VStack>
    </Box>
  );
}