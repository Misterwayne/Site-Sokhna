// app/(main)/articles/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { Container, Heading, VStack, Text, Box, Divider, Tabs, TabList, Tab, TabPanels, TabPanel, UnorderedList, OrderedList, ListItem, Link as ChakraLink, Code, HStack } from '@chakra-ui/react';
import ReactMarkdown from 'react-markdown';
import NextImage from 'next/image';
import PDFViewer from '../../../_components/PDFViewer';
import BackButton from '../../../_components/BackButton';
import { getArticles, Article } from '@/lib/supabase';
import type { Metadata, ResolvingMetadata } from 'next';

// Function to get a single article by slug
async function getArticle(slug: string): Promise<Article | null> {
  const articles = await getArticles();
  return articles.find((article: Article) => article.slug === slug) || null;
}

// --- Dynamic Metadata ---
type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);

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
export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticle(slug);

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
        <HStack justify="flex-start" w="full" mb={4}>
          <BackButton text="← Retour aux articles" />
        </HStack>
        <Heading as="h1" size="xl" textAlign="center" color="gray.800">
          {article.title}
        </Heading>
        <Text textAlign="center" color="gray.500" fontSize="sm" suppressHydrationWarning>
          Publié le {new Date(article.date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
        </Text>

        {/* Optional Featured Image */}
        {article.featured_image && (
          <Box position="relative" width="100%" height={{ base: '250px', md: '400px' }} my={6} borderRadius="md" overflow="hidden">
            <NextImage
              src={article.featured_image}
              alt={`Image principale pour ${article.title}`}
              fill
              style={{ objectFit: 'cover' }}
              priority // Prioritize loading if above the fold
            />
          </Box>
        )}

        <Divider my={6} />

        {/* Content Tabs */}
        <Tabs variant="enclosed" colorScheme="pink">
          <TabList>
            <Tab>Article</Tab>
            {article.pdf_url && <Tab>Document PDF</Tab>}
          </TabList>

          <TabPanels>
            {/* Article Content Tab */}
            <TabPanel px={0}>
              <Box className="article-content">
                <ReactMarkdown components={MarkdownComponents}>
                  {article.content}
                </ReactMarkdown>
              </Box>
            </TabPanel>

            {/* PDF Viewer Tab */}
            {article.pdf_url && (
              <TabPanel px={0}>
                <PDFViewer pdfUrl={article.pdf_url} title={article.title} />
              </TabPanel>
            )}
          </TabPanels>
        </Tabs>
      </VStack>
    </Container>
  );
}