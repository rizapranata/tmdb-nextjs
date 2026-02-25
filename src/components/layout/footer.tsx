"use client";

import { Card, CardFooter, Text } from "@chakra-ui/react";

export default function Footer() {
  return (
    <Card mt={10} borderWidth="1px" borderColor="gray.200" boxShadow="sm">
      <CardFooter
        as="footer"
        justify="center"
        borderTopWidth="1px"
        borderColor="gray.200"
      >
        <Text fontSize="sm" color="gray.500">
          &copy; {new Date().getFullYear()} TMDB Next.js App. All rights
          reserved.
        </Text>
      </CardFooter>
    </Card>
  );
}
