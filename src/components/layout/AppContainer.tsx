"use client";

import { Container } from "@chakra-ui/react";

export function AppContainer({ children }: { children: React.ReactNode }) {
  return (
    <Container maxW="container.xl" px={{ base: 4, sm: 6, md: 18, lg: 35, xl: 30 }}>
      {children}
    </Container>
  );
}
