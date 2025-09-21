// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ChakraProviderWrapper } from "./_components/ChakraProviderWrapper"; // Import the wrapper
import { AuthProvider } from "./_components/AuthContext"; // Import the auth provider
import ErrorBoundary from "./_components/ErrorBoundary"; // Import the error boundary

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://sokhnafall.com'),
  title: {
    default: "Sokhna Fall - Thérapeute Familiale & Victimologue",
    template: "%s | Sokhna Fall"
  },
  description: "Accompagnement psychologique et thérapeutique par Sokhna Fall, thérapeute familiale, victimologue, anthropologue et formatrice à Paris et Le Kremlin-Bicêtre.",
  keywords: [
    "thérapeute familiale",
    "victimologue", 
    "anthropologue",
    "thérapie de couple",
    "thérapie familiale",
    "accompagnement psychologique",
    "Paris",
    "Le Kremlin-Bicêtre",
    "Sokhna Fall"
  ],
  authors: [{ name: "Sokhna Fall" }],
  creator: "Sokhna Fall",
  publisher: "Sokhna Fall",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://sokhnafall.com',
    siteName: 'Sokhna Fall - Thérapeute',
    title: 'Sokhna Fall - Thérapeute Familiale & Victimologue',
    description: 'Accompagnement psychologique et thérapeutique par Sokhna Fall, thérapeute familiale, victimologue, anthropologue et formatrice.',
    images: [
      {
        url: '/logos/butterfly.png',
        width: 1200,
        height: 630,
        alt: 'Sokhna Fall - Thérapeute',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sokhna Fall - Thérapeute Familiale & Victimologue',
    description: 'Accompagnement psychologique et thérapeutique par Sokhna Fall.',
    images: ['/logos/butterfly.png'],
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
  icons: {
    icon: '/logos/butterfly.png',
    shortcut: '/logos/butterfly.png',
    apple: '/logos/butterfly.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={inter.className} suppressHydrationWarning={true}>
        <ChakraProviderWrapper>
          <AuthProvider>
            <ErrorBoundary>
              {children}
            </ErrorBoundary>
          </AuthProvider>
        </ChakraProviderWrapper>
      </body>
    </html>
  );
}