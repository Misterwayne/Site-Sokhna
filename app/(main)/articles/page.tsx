// app/(main)/articles/page.tsx
import { Container, Heading, SimpleGrid, Box, Text } from '@chakra-ui/react';
import ArticleCard from '../../_components/ArticleCard'; // Import the card component
import { getArticles, Article } from '@/lib/supabase';

export default async function ArticlesListPage() {
  let articles = await getArticles();

  // Sort articles by date (most recent first)
  articles = articles.sort((a: Article, b: Article) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <Container maxW="container.xl" py={{ base: 8, md: 12 }} bg={"pink.700"}>
      <Box mb={10}>
        <Heading as="h1" size="xl" textAlign="center" color="gray.200">
          Articles
        </Heading>
      </Box>

      {articles.length > 0 ? (
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={{ base: 6, md: 8 }}>
          {articles.map((article: Article) => (
            <ArticleCard
              key={article.id}
              title={article.title}
              excerpt={article.excerpt}
              slug={article.slug}
              date={article.date}
              imageUrl={article.featured_image} // Pass the image URL
            />
          ))}
        </SimpleGrid>
      ) : (
        <Text textAlign="center" color="gray.500" mt={10}>
          Aucun article n&apos;a été publié pour le moment.
        </Text>
      )}
    </Container>
  );
}