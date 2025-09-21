"use client";

import { useRouter } from 'next/navigation';
import { Button, HStack, Icon, Text } from '@chakra-ui/react';
import { ArrowBackIcon } from '@chakra-ui/icons';

interface BackButtonProps {
  text?: string;
  variant?: 'solid' | 'outline' | 'ghost' | 'link';
  colorScheme?: string;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

export default function BackButton({ 
  text = "Retour", 
  variant = "ghost",
  colorScheme = "pink",
  size = "md",
  onClick
}: BackButtonProps) {
  const router = useRouter();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      router.back();
    }
  };

  return (
    <Button
      variant={variant}
      colorScheme={colorScheme}
      size={size}
      onClick={handleClick}
      leftIcon={<ArrowBackIcon />}
      _hover={{
        transform: 'translateX(-2px)',
        transition: 'transform 0.2s ease-in-out'
      }}
    >
      {text}
    </Button>
  );
}
