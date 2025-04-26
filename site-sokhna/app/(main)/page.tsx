
import fs from 'fs/promises'
import path from 'path';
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
} from '@chakra-ui/react';
import NextImage from 'next/image'; // Use next/image for optimization
import ContactSection from '../_components/ContactSection'; // Adjust path if necessary
// --- Data Interfaces (Good practice) ---
interface AccueilData {
  nom: string;
  prenom: string;
  qualites: string[];
}

interface Reference {
  id: number;
  name: string;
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
    console.error(`Error reading data from ${fileName}:`, error);
    throw new Error(`Could not read data file: ${fileName}`);
  }
}

// --- The Page Component ---
export default async function HomePage() {
  // Fetch data on the server
  const accueilData = await getData<AccueilData>('accueil.json');
  const references = await getData<Reference[]>('references.json');
  let actualites = await getData<Actualite[]>('actualites.json');

  // Sort actualites by date (most recent first)
  actualites = actualites.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Define the primary color from the business card (approximate)
  const primaryColor = "pink.700"; // Adjust based on visual preference (e.g., pink.600, purple.600)

  return (
    <Container maxW="container.xl" py={{ base: 8, md: 12 }} bg="white">
      <VStack spacing={{ base: 16, md: 24 }} align="stretch">

        {/* === Hero Section === */}
        <Stack
          direction={{ base: 'column', md: 'row' }}
          spacing={{ base: 6, md: 10 }}
          align="center"
          h={"70vh"}
          justify="center"
        >
          {/* Butterfly Image */}
          <Box
            boxSize={{ base: '200px', md: '250px', lg: '300px' }}
            position="relative"
            flexShrink={0} // Prevent image from shrinking too much on flex layouts
          >
            <NextImage
              src="/logos/butterfly.png"
              alt="Papillon bleu sur une fleur"
              fill
              style={{ objectFit: 'cover', borderRadius: 'md' }} // Use 'md' border radius for a soft edge
              priority // Load this image eagerly
            />
          </Box>

          {/* Name and Qualities */}
          <VStack spacing={4} align={{ base: 'center', md: 'flex-start' }} textAlign={{ base: 'center', md: 'left' }}>
            <Heading as="h1" size={{ base: 'xl', md: '2xl' }} color={primaryColor}>
              {accueilData.prenom} {accueilData.nom}
            </Heading>
            <HStack spacing={2} wrap="wrap" justify={{ base: 'center', md: 'flex-start' }}>
              {accueilData.qualites.map((q, index) => (
                <Tag key={index} size="md" variant="outline" colorScheme="pink"> {/* Using pink color scheme */}
                  {q}
                </Tag>
              ))}
            </HStack>
             {/* Optional: Add a short introductory sentence */}
             <Text fontSize="lg" color="gray.600" pt={2}>
                Accompagnement psychologique et thérapeutique pour individus, familles et couples.
            </Text>
          </VStack>
        </Stack>

        <Divider />

        {/* === References Section === */}
        <Box h={"50vh"}>
          <Heading as="h2" size="lg" mb={8} textAlign="center" color="pink.700">
            Références & Affiliations
          </Heading>
          <SimpleGrid
            columns={{ base: 2, md: 4 }}
            spacing={{ base: 8, md: 12 }}
            justifyItems="center"
            alignItems="center" // Vertically center logos if heights differ
          >
            {references.map((ref) => (
              <Link
                  key={ref.id}
                  href={ref.link}
                  isExternal={ref.link !== '#'} // Only make external if link is not '#'
                  _hover={{ opacity: 0.7 }}
                  aria-label={ref.name} // Accessibility
                  display="flex" // Helps with alignment
                  justifyContent="center"
              >
                  <Box position="relative" width={{ base: '120px', md: '150px' }} height={{ base: '60px', md: '75px' }}>
                      <NextImage
                          src={ref.logo}
                          alt={ref.name}
                          fill
                          style={{ objectFit: 'contain' }} // Use contain for logos
                      />
                  </Box>
              </Link>
            ))}
          </SimpleGrid>
        </Box>

        <Divider />

        {/* === Actualité Section === */}
        <Box h={"50vh"}>
          <Heading as="h2" size="lg" mb={8} textAlign="center" color="pink.700" >
            Actualités
          </Heading>
          <VStack spacing={5} align="stretch" maxWidth={{ base: "100%", md: "700px" }} mx="auto">
            {actualites.length > 0 ? (
              actualites.map((actu) => (
                <Box key={actu.id} p={5} borderWidth="1px" borderRadius="md" shadow="sm" bg="white">
                  <Text fontSize="sm" color="gray.500" mb={1}>
                    {new Date(actu.date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </Text>
                  <Heading as="h3" size="md" mb={2} color="gray.800">{actu.title}</Heading>
                  <Text color="gray.600">{actu.description}</Text>
                </Box>
              ))
            ) : (
              <Text textAlign="center" color="gray.500">Aucune actualité pour le moment.</Text>
            )}
          </VStack>
        </Box>

        <Divider />

        {/* === Contact Section === */}
        
        <ContactSection />

      </VStack>
    </Container>
  );
}