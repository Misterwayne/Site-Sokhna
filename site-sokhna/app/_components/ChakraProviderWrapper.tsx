// app/_components/ChakraProviderWrapper.tsx
"use client";

import { ChakraProvider } from '@chakra-ui/react';

import { extendTheme } from '@chakra-ui/react'


const colors = {
  brand: {
    900: '#1a365d',
    800: '#153e75',
    700: '#2a69ac',
  },
}
const theme = extendTheme({ colors })

export function ChakraProviderWrapper({ children }: { children: React.ReactNode }) {
  // You can pass the customized theme to the provider: <ChakraProvider theme={theme}>
  return <ChakraProvider>{children}</ChakraProvider>;
}