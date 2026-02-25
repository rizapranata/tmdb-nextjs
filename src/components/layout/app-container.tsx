"use client";

import { Container } from "@chakra-ui/react";

export function AppContainer({ children }: { children: React.ReactNode }) {
  return (
    <Container maxW="container.xl" px={{ base: 4, md: 20, lg: 40, xl: 0 }}>
      {children}
    </Container>
  );
}
