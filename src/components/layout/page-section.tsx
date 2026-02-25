"use client";

import { Box } from '@chakra-ui/react';

export function PageSection({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Box py={{ base: 6, md: 10 }}>
      {children}
    </Box>
  );
}