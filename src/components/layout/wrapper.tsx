"use client";

import { Container } from "@chakra-ui/react";

export default function Wrapper({ children }: { children: React.ReactNode }) {
  return <Container maxW="md">{children}</Container>;
}