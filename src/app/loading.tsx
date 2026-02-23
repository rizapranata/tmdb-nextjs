'use client';

import { Box } from "@chakra-ui/react";

export default function Loading() {
  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="center"
      height="100vh"
    >
      <p>Loading...</p>
    </Box>
  );
}
