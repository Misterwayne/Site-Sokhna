"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Box, VStack, HStack } from '@chakra-ui/react';
import { useAuth } from '../../_components/AuthContext';
import LoginForm from '../../_components/LoginForm';
import BackButton from '../../_components/BackButton';

export default function AdminLoginPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push('/admin');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <Box minH="100vh" display="flex" alignItems="center" justifyContent="center">
        {/* Loading state handled by LoginForm */}
      </Box>
    );
  }

  if (user) {
    return null; // Will redirect to admin
  }

  return (
    <Box minH="100vh" bg="gray.50">
      <VStack spacing={8} py={8}>
        <HStack justify="flex-start" w="full" maxW="md" px={4}>
          <BackButton 
            text="← Retour au site" 
            onClick={() => router.push('/')}
          />
        </HStack>
        <Box display="flex" alignItems="center" justifyContent="center" flex="1">
          <LoginForm onSuccess={() => router.push('/admin')} />
        </Box>
      </VStack>
    </Box>
  );
}
