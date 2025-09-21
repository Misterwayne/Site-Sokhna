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
} from '@chakra-ui/react';
import { useState, useEffect } from 'react';
import { News, createNews, updateNews } from '@/lib/supabase';
import { logger } from '@/lib/logger';

interface NewsModalProps {
  isOpen: boolean;
  onClose: () => void;
  news?: News | null;
}

export default function NewsModal({ isOpen, onClose, news }: NewsModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    published: false,
  });
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  useEffect(() => {
    if (news) {
      setFormData({
        title: news.title,
        description: news.description,
        date: news.date,
        published: news.published,
      });
    } else {
      setFormData({
        title: '',
        description: '',
        date: new Date().toISOString().split('T')[0],
        published: false,
      });
    }
  }, [news, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (news) {
        await updateNews(news.id, formData);
        toast({
          title: "Actualité mise à jour",
          status: "success",
          duration: 3000,
          isClosable: true,
        });
      } else {
        await createNews(formData);
        toast({
          title: "Actualité créée",
          status: "success",
          duration: 3000,
          isClosable: true,
        });
      }

      onClose();
    } catch (error) {
      logger.error('Error saving news', error);
      toast({
        title: "Erreur",
        description: "Impossible de sauvegarder l'actualité",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>
          {news ? 'Modifier l\'actualité' : 'Nouvelle actualité'}
        </ModalHeader>
        <ModalCloseButton />
        
        <form onSubmit={handleSubmit}>
          <ModalBody>
            <VStack spacing={4}>
              <FormControl isRequired>
                <FormLabel>Titre</FormLabel>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Titre de l'actualité"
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
                <FormLabel>Description</FormLabel>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Description de l'actualité"
                  rows={5}
                />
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
              {news ? 'Mettre à jour' : 'Créer'}
            </Button>
          </ModalFooter>
        </form>
      </ModalContent>
    </Modal>
  );
}
