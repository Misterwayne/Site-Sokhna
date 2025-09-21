"use client";

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  Button,
  VStack,
  HStack,
  Heading,
  Text,
  Spinner,
  Center,
  useToast,
  Container,
  Card,
  CardBody,
  SimpleGrid,
  Badge,
  IconButton,
  useDisclosure,
} from '@chakra-ui/react';
import { EditIcon, DeleteIcon, AddIcon, ViewIcon } from '@chakra-ui/icons';
import { useAuth } from '../_components/AuthContext';
import { getArticles, getNews, deleteArticle, deleteNews, Article, News } from '@/lib/supabase';
import { logger } from '@/lib/logger';
import ArticleModal from '../_components/ArticleModal';
import NewsModal from '../_components/NewsModal';
import BackButton from '../_components/BackButton';

export default function AdminPage() {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();
  const toast = useToast();
  const [articles, setArticles] = useState<Article[]>([]);
  const [news, setNews] = useState<News[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [selectedNews, setSelectedNews] = useState<News | null>(null);
  
  const {
    isOpen: isArticleModalOpen,
    onOpen: onArticleModalOpen,
    onClose: onArticleModalClose,
  } = useDisclosure();
  
  const {
    isOpen: isNewsModalOpen,
    onOpen: onNewsModalOpen,
    onClose: onNewsModalClose,
  } = useDisclosure();

  const loadData = useCallback(async () => {
    try {
      setDataLoading(true);
      const [articlesData, newsData] = await Promise.all([
        getArticles(false), // Get all articles including unpublished
        getNews(false) // Get all news including unpublished
      ]);
      setArticles(articlesData);
      setNews(newsData);
    } catch (error) {
      logger.error('Error loading data', error);
      toast({
        title: "Erreur",
        description: "Impossible de charger les données",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setDataLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/admin/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user, loadData]);

  const handleCreateArticle = () => {
    setSelectedArticle(null);
    onArticleModalOpen();
  };

  const handleEditArticle = (article: Article) => {
    setSelectedArticle(article);
    onArticleModalOpen();
  };

  const handleDeleteArticle = async (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet article ?')) {
      try {
        await deleteArticle(id);
        await loadData();
        toast({
          title: "Article supprimé",
          status: "success",
          duration: 3000,
          isClosable: true,
        });
      } catch (error) {
        toast({
          title: "Erreur",
          description: "Impossible de supprimer l'article",
          status: "error",
          duration: 5000,
          isClosable: true,
        });
      }
    }
  };

  const handleCreateNews = () => {
    setSelectedNews(null);
    onNewsModalOpen();
  };

  const handleEditNews = (news: News) => {
    setSelectedNews(news);
    onNewsModalOpen();
  };

  const handleDeleteNews = async (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette actualité ?')) {
      try {
        await deleteNews(id);
        await loadData();
        toast({
          title: "Actualité supprimée",
          status: "success",
          duration: 3000,
          isClosable: true,
        });
      } catch (error) {
        toast({
          title: "Erreur",
          description: "Impossible de supprimer l'actualité",
          status: "error",
          duration: 5000,
          isClosable: true,
        });
      }
    }
  };

  const handleModalClose = () => {
    onArticleModalClose();
    onNewsModalClose();
    loadData(); // Reload data after modal closes
  };

  if (loading) {
    return (
      <Center minH="100vh">
        <VStack spacing={4}>
          <Spinner size="xl" color="pink.500" />
          <Text>Chargement...</Text>
        </VStack>
      </Center>
    );
  }

  if (!user) {
    return null; // Will redirect to login
  }

  return (
    <Box minH="100vh" bg="gray.50">
      <Container maxW="container.xl" py={8}>
        <VStack spacing={8} align="stretch">
          {/* Back Button */}
          <HStack justify="flex-start" w="full">
            <BackButton 
              text="← Retour au site" 
              onClick={() => router.push('/')}
            />
          </HStack>

          {/* Header */}
          <HStack justify="space-between" align="center">
            <VStack align="flex-start" spacing={1}>
              <Heading size="lg" color="pink.700">
                Administration
              </Heading>
              <Text color="gray.600">
                Gestion du contenu du site
              </Text>
            </VStack>
            <Button
              colorScheme="pink"
              variant="outline"
              onClick={() => signOut()}
            >
              Se déconnecter
            </Button>
          </HStack>

          {dataLoading ? (
            <Center py={12}>
              <VStack spacing={4}>
                <Spinner size="xl" color="pink.500" />
                <Text>Chargement des données...</Text>
              </VStack>
            </Center>
          ) : (
            <>
              {/* Articles Section */}
              <Card>
                <CardBody>
                  <VStack spacing={6} align="stretch">
                    <HStack justify="space-between">
                      <Heading size="md" color="pink.700">
                        Articles ({articles.length})
                      </Heading>
                      <Button
                        leftIcon={<AddIcon />}
                        colorScheme="pink"
                        onClick={handleCreateArticle}
                      >
                        Nouvel article
                      </Button>
                    </HStack>

                    <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={4}>
                      {articles.map((article) => (
                        <Card key={article.id} variant="outline">
                          <CardBody>
                            <VStack align="stretch" spacing={3}>
                              <HStack justify="space-between" align="flex-start">
                                <Text fontWeight="bold" noOfLines={2}>
                                  {article.title}
                                </Text>
                                <Badge
                                  colorScheme={article.published ? "green" : "orange"}
                                  size="sm"
                                >
                                  {article.published ? "Publié" : "Brouillon"}
                                </Badge>
                              </HStack>
                              
                              <Text fontSize="sm" color="gray.600" noOfLines={2}>
                                {article.excerpt}
                              </Text>
                              
                              <Text fontSize="xs" color="gray.500">
                                <span suppressHydrationWarning>
                                  {new Date(article.date).toLocaleDateString('fr-FR')}
                                </span>
                              </Text>

                              <HStack spacing={2}>
                                <IconButton
                                  aria-label="Modifier l'article"
                                  icon={<EditIcon />}
                                  size="sm"
                                  colorScheme="blue"
                                  variant="outline"
                                  onClick={() => handleEditArticle(article)}
                                />
                                <IconButton
                                  aria-label="Supprimer l'article"
                                  icon={<DeleteIcon />}
                                  size="sm"
                                  colorScheme="red"
                                  variant="outline"
                                  onClick={() => handleDeleteArticle(article.id)}
                                />
                              </HStack>
                            </VStack>
                          </CardBody>
                        </Card>
                      ))}
                    </SimpleGrid>
                  </VStack>
                </CardBody>
              </Card>

              {/* News Section */}
              <Card>
                <CardBody>
                  <VStack spacing={6} align="stretch">
                    <HStack justify="space-between">
                      <Heading size="md" color="pink.700">
                        Actualités ({news.length})
                      </Heading>
                      <Button
                        leftIcon={<AddIcon />}
                        colorScheme="pink"
                        onClick={handleCreateNews}
                      >
                        Nouvelle actualité
                      </Button>
                    </HStack>

                    <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={4}>
                      {news.map((newsItem) => (
                        <Card key={newsItem.id} variant="outline">
                          <CardBody>
                            <VStack align="stretch" spacing={3}>
                              <HStack justify="space-between" align="flex-start">
                                <Text fontWeight="bold" noOfLines={2}>
                                  {newsItem.title}
                                </Text>
                                <Badge
                                  colorScheme={newsItem.published ? "green" : "orange"}
                                  size="sm"
                                >
                                  {newsItem.published ? "Publié" : "Brouillon"}
                                </Badge>
                              </HStack>
                              
                              <Text fontSize="sm" color="gray.600" noOfLines={3}>
                                {newsItem.description}
                              </Text>
                              
                              <Text fontSize="xs" color="gray.500">
                                <span suppressHydrationWarning>
                                  {new Date(newsItem.date).toLocaleDateString('fr-FR')}
                                </span>
                              </Text>

                              <HStack spacing={2}>
                                <IconButton
                                  aria-label="Modifier l'actualité"
                                  icon={<EditIcon />}
                                  size="sm"
                                  colorScheme="blue"
                                  variant="outline"
                                  onClick={() => handleEditNews(newsItem)}
                                />
                                <IconButton
                                  aria-label="Supprimer l'actualité"
                                  icon={<DeleteIcon />}
                                  size="sm"
                                  colorScheme="red"
                                  variant="outline"
                                  onClick={() => handleDeleteNews(newsItem.id)}
                                />
                              </HStack>
                            </VStack>
                          </CardBody>
                        </Card>
                      ))}
                    </SimpleGrid>
                  </VStack>
                </CardBody>
              </Card>
            </>
          )}
        </VStack>
      </Container>

      {/* Modals */}
      <ArticleModal
        isOpen={isArticleModalOpen}
        onClose={handleModalClose}
        article={selectedArticle}
      />
      
      <NewsModal
        isOpen={isNewsModalOpen}
        onClose={handleModalClose}
        news={selectedNews}
      />
    </Box>
  );
}