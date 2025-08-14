// app/(main)/layout.tsx
import { Box } from '@chakra-ui/react';
import Navbar from '../_components/Navbar'; // Import Navbar
import Footer from '../_components/Footer'; // Import Footer

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Box display="flex" flexDirection="column" minHeight="100vh">
       <Navbar /> {/* Render Navbar at the top */}
       <Box as="main" flex="1" width="100%" bg={"white.700"}> {/* Main content area takes remaining height */}
           {children} {/* Page content will be rendered here */}
       </Box>
       <Footer /> {/* Render Footer at the bottom */}
    </Box>
  );
}