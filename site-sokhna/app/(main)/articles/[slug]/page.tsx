// app/(main)/articles/[slug]/page.tsx
import fs from 'fs/promises';
import path from 'path';
import { notFound } from 'next/navigation';
import { Container, Heading, Text, Box, Link as ChakraLink, UnorderedList, OrderedList, ListItem, Code, Divider, VStack } from '@chakra-ui/react';
import NextImage from 'next/image';
import ReactMarkdown from 'react-markdown'; // Import react-markdown
import type { Metadata, ResolvingMetadata } from 'next';

interface Article {
  id: string;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  featuredImage?: string;
  content: string; // Markdown content
}

// Helper function to read JSON data (reuse or place in lib/utils)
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

// Fetch a single article by slug
async function getArticle(slug: string): Promise<Article | undefined> {
    const articles = await getData<Article[]>('articles.json');
    return articles.find(article => article.slug === slug);
}

// --- Dynamic Metadata ---
type Props = {
  params: { slug: string }
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const article = await getArticle(params.slug);

  if (!article) {
    return {
      title: 'Article Non Trouvé',
    }
  }

  // optionally access and extend (rather than replace) parent metadata
  // const previousImages = (await parent).openGraph?.images || []

  return {
    title: `${article.title} | Sokhna Fall`,
    description: article.excerpt,
    // openGraph: {
    //   images: ['/some-specific-page-image.jpg', ...previousImages],
    // },
  }
}


// --- Page Component ---
export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const article = await getArticle(params.slug);

  // If article not found based on slug, render 404 page
  if (!article) {
    notFound();
  }

  // --- Configure Markdown Component Rendering ---
  const MarkdownComponents = {
    h1: (props: any) => <Heading as="h1" size="xl" my={6} {...props} />,
    h2: (props: any) => <Heading as="h2" size="lg" my={5} borderBottom="2px" borderColor="pink.200" pb={1} {...props} />,
    h3: (props: any) => <Heading as="h3" size="md" my={4} {...props} />,
    h4: (props: any) => <Heading as="h4" size="sm" my={3} {...props} />,
    p: (props: any) => <Text my={4} lineHeight="tall" {...props} />,
    ul: (props: any) => <UnorderedList my={4} ml={6} spacing={2} {...props} />,
    ol: (props: any) => <OrderedList my={4} ml={6} spacing={2} {...props} />,
    li: (props: any) => <ListItem {...props} />,
    a: (props: any) => <ChakraLink color="pink.600" isExternal textDecoration="underline" _hover={{ color: 'pink.800' }} {...props} />,
    code: (props: any) => <Code colorScheme="gray" p={1} fontSize="sm" {...props} />, // Inline code
    pre: (props: any) => <Box as="pre" p={4} bg="gray.50" borderRadius="md" my={4} overflowX="auto"><code {...props} /> </Box>, // Code block
    blockquote: (props: any) => <Box as="blockquote" borderLeft="4px" borderColor="gray.300" pl={4} my={4} fontStyle="italic" color="gray.600" {...props} />,
    hr: (props: any) => <Divider my={6} {...props} />,
    // img: (props: any) => <NextImage src={props.src} alt={props.alt} width={...} height={...}/> // Needs width/height or fill
    // Add other elements as needed (table, etc.)
  };

  return (
    <Container maxW="container.md" py={{ base: 8, md: 12 }}> {/* Slightly narrower container for readability */}
      <VStack spacing={4} align="stretch">
        <Heading as="h1" size="xl" textAlign="center" color="gray.800">
          {article.title}
        </Heading>
        <Text textAlign="center" color="gray.500" fontSize="sm">
          Publié le {new Date(article.date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
        </Text>

        {/* Optional Featured Image */}
        {article.featuredImage && (
          <Box position="relative" width="100%" height={{ base: '250px', md: '400px' }} my={6} borderRadius="md" overflow="hidden">
            <NextImage
              src={article.featuredImage}
              alt={`Image principale pour ${article.title}`}
              fill
              style={{ objectFit: 'cover' }}
              priority // Prioritize loading if above the fold
            />
          </Box>
        )}

        <Divider my={6} />

        {/* Article Content */}
        <Box className="article-content"> {/* Add a class for potential global styling */}
            <ReactMarkdown components={MarkdownComponents}>
                {article.content}
            </ReactMarkdown>
        </Box>
      </VStack>
    </Container>
  );
}