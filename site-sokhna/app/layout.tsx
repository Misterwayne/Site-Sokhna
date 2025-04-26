// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ChakraProviderWrapper } from "./_components/ChakraProviderWrapper"; // Import the wrapper

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sokhna Fall - Thérapeute Familiale & Victimologue", // Update title
  description: "Accompagnement psychologique et thérapeutique par Sokhna Fall, thérapeute familiale, victimologue, ethnologue et formatrice à Paris et Montreuil.", // Update description
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <ChakraProviderWrapper>
          {children}
        </ChakraProviderWrapper>
      </body>
    </html>
  );
}