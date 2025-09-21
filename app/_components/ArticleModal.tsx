"use client";

import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Button,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Switch,
  VStack,
  HStack,
  useToast,
  Box,
  Text,
} from '@chakra-ui/react';
import { useState, useEffect } from 'react';
import { Article, createArticle, updateArticle, uploadFile } from '@/lib/supabase';
import { logger } from '@/lib/logger';

interface ArticleModalProps {
  isOpen: boolean;
  onClose: () => void;
  article?: Article | null;
}

export default function ArticleModal({ isOpen, onClose, article }: ArticleModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    date: '',
    excerpt: '',
    content: '',
    featured_image: '',
    pdf_url: '',
    published: false,
  });
  const [loading, setLoading] = useState(false);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const toast = useToast();

  useEffect(() => {
    if (article) {
      setFormData({
        title: article.title,
        slug: article.slug,
        date: article.date,
        excerpt: article.excerpt,
        content: article.content,
        featured_image: article.featured_image || '',
        pdf_url: article.pdf_url || '',
        published: article.published,
      });
    } else {
      setFormData({
        title: '',
        slug: '',
        date: new Date().toISOString().split('T')[0],
        excerpt: '',
        content: '',
        featured_image: '',
        pdf_url: '',
        published: false,
      });
    }
    setPdfFile(null);
    setImageFile(null);
  }, [article, isOpen]);

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setFormData(prev => ({
      ...prev,
      title,
      slug: !article ? generateSlug(title) : prev.slug,
    }));
  };

  const handleFileUpload = async (file: File, type: 'pdf' | 'image') => {
    try {
      const timestamp = Date.now();
      const fileName = `${timestamp}-${file.name}`;
      const bucket = type === 'pdf' ? 'pdfs' : 'images';
      const path = type === 'pdf' ? `articles/${fileName}` : `articles/${fileName}`;
      
      const publicUrl = await uploadFile(file, bucket, path);
      return publicUrl;
    } catch (error) {
      logger.error('Upload error', error);
      throw error;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let updatedFormData = { ...formData };

      // Upload files if selected
      if (pdfFile) {
        const pdfUrl = await handleFileUpload(pdfFile, 'pdf');
        updatedFormData.pdf_url = pdfUrl;
      }

      if (imageFile) {
        const imageUrl = await handleFileUpload(imageFile, 'image');
        updatedFormData.featured_image = imageUrl;
      }

      if (article) {
        await updateArticle(article.id, updatedFormData);
        toast({
          title: "Article mis à jour",
          status: "success",
          duration: 3000,
          isClosable: true,
        });
      } else {
        await createArticle(updatedFormData);
        toast({
          title: "Article créé",
          status: "success",
          duration: 3000,
          isClosable: true,
        });
      }

      onClose();
    } catch (error) {
      logger.error('Error saving article', error);
      toast({
        title: "Erreur",
        description: "Impossible de sauvegarder l'article",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>
          {article ? 'Modifier l\'article' : 'Nouvel article'}
        </ModalHeader>
        <ModalCloseButton />
        
        <form onSubmit={handleSubmit}>
          <ModalBody>
            <VStack spacing={4}>
              <FormControl isRequired>
                <FormLabel>Titre</FormLabel>
                <Input
                  value={formData.title}
                  onChange={handleTitleChange}
                  placeholder="Titre de l'article"
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel>Slug (URL)</FormLabel>
                <Input
                  value={formData.slug}
                  onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
                  placeholder="slug-de-larticle"
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel>Date</FormLabel>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel>Résumé</FormLabel>
                <Textarea
                  value={formData.excerpt}
                  onChange={(e) => setFormData(prev => ({ ...prev, excerpt: e.target.value }))}
                  placeholder="Résumé de l'article"
                  rows={3}
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel>Contenu (Markdown)</FormLabel>
                <Textarea
                  value={formData.content}
                  onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="Contenu de l'article en Markdown"
                  rows={10}
                />
              </FormControl>

              <FormControl>
                <FormLabel>Image principale</FormLabel>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                />
                {formData.featured_image && (
                  <Text fontSize="sm" color="gray.600" mt={1}>
                    Image actuelle: {formData.featured_image}
                  </Text>
                )}
              </FormControl>

              <FormControl>
                <FormLabel>Document PDF</FormLabel>
                <Input
                  type="file"
                  accept=".pdf"
                  onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                />
                {formData.pdf_url && (
                  <Text fontSize="sm" color="gray.600" mt={1}>
                    PDF actuel: {formData.pdf_url}
                  </Text>
                )}
              </FormControl>

              <FormControl>
                <HStack>
                  <FormLabel mb={0}>Publié</FormLabel>
                  <Switch
                    isChecked={formData.published}
                    onChange={(e) => setFormData(prev => ({ ...prev, published: e.target.checked }))}
                    colorScheme="pink"
                  />
                </HStack>
              </FormControl>
            </VStack>
          </ModalBody>

          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onClose}>
              Annuler
            </Button>
            <Button
              type="submit"
              colorScheme="pink"
              isLoading={loading}
              loadingText="Sauvegarde..."
            >
              {article ? 'Mettre à jour' : 'Créer'}
            </Button>
          </ModalFooter>
        </form>
      </ModalContent>
    </Modal>
  );
}
