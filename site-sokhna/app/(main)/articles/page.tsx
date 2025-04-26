// app/(main)/articles/page.tsx
import fs from 'fs/promises';
import path from 'path';
import { Container, Heading, SimpleGrid, Box, Text } from '@chakra-ui/react';
import ArticleCard from '../../_components/ArticleCard'; // Import the card component

// Define Article interface (can be moved to a shared types file)
interface Article {
  id: string;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  featuredImage?: string; // Optional image
  content: string;
}

// Helper function to read JSON data (reuse from homepage or place in lib/utils)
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

export default async function ArticlesListPage() {
  let articles = await getData<Article[]>('articles.json');

  // Sort articles by date (most recent first)
  articles = articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <Container maxW="container.xl" py={{ base: 8, md: 12 }} bg={"pink.700"}>
      <Box mb={10}>
        <Heading as="h1" size="xl" textAlign="center" color="gray.200">
          Articles & Réflexions
        </Heading>
        {/* Optional: Add a subtitle */}
        {/* <Text textAlign="center" mt={2} color="gray.500">
          Explorez des sujets liés à la thérapie, au bien-être et à la psychologie.
        </Text> */}
      </Box>

      {articles.length > 0 ? (
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={{ base: 6, md: 8 }}>
          {articles.map((article) => (
            <ArticleCard
              key={article.id}
              title={article.title}
              excerpt={article.excerpt}
              slug={article.slug}
              date={article.date}
              imageUrl={article.featuredImage} // Pass the image URL
            />
          ))}
        </SimpleGrid>
      ) : (
        <Text textAlign="center" color="gray.500" mt={10}>
          Aucun article n'a été publié pour le moment.
        </Text>
      )}
    </Container>
  );
}