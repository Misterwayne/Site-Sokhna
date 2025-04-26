// app/_components/ArticleCard.tsx
"use client"; // Card might have hover effects or interactivity, good practice

import {
  Card,
  CardBody,
  Heading,
  Text,
  Stack,
  LinkBox,
  LinkOverlay,
  Box,
  useColorModeValue, // To potentially use theme colors
} from '@chakra-ui/react';
import NextImage from 'next/image';
import NextLink from 'next/link';

interface ArticleCardProps {
  title: string;
  excerpt: string;
  slug: string;
  date: string;
  imageUrl?: string; // Make image optional
}

export default function ArticleCard({ title, excerpt, slug, date, imageUrl }: ArticleCardProps) {
  const hoverBg = useColorModeValue('gray.50', 'gray.700'); // Subtle hover background

  return (
    <LinkBox
      as={Card}
      overflow="hidden"
      variant="outline"
      transition="all 0.2s ease-in-out"
      _hover={{ shadow: 'md', bg: hoverBg }}
      height="100%" // Ensure cards in a grid have same height potential
      display="flex"
      flexDirection="column"
    >
      {/* Optional Image */}
      {imageUrl && (
        <Box position="relative" width="100%" paddingTop="56.25%"> {/* 16:9 Aspect Ratio */}
          <NextImage
            src={imageUrl}
            alt={`Image pour ${title}`}
            fill
            style={{ objectFit: 'cover' }}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Optimize image loading
          />
        </Box>
      )}

      <CardBody display="flex" flexDirection="column" flexGrow={1}>
        <Stack spacing="3" flexGrow={1}>
          <Heading size="md">
            {/* Use LinkOverlay for the clickable title */}
            <NextLink href={`/articles/${slug}`} passHref legacyBehavior>
              <LinkOverlay>{title}</LinkOverlay>
            </NextLink>
          </Heading>
          <Text fontSize="sm" color="gray.500">
            Publié le {new Date(date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
          </Text>
          <Text noOfLines={3} color="gray.600"> {/* Limit excerpt lines */}
            {excerpt}
          </Text>
        </Stack>
         {/* Optionally add a 'Read More' link at the bottom if preferred */}
         {/* <NextLink href={`/articles/${slug}`} passHref legacyBehavior>
             <ChakraLink mt={4} alignSelf="flex-start" color="pink.700">Lire la suite →</ChakraLink>
         </NextLink> */}
      </CardBody>
    </LinkBox>
  );
}