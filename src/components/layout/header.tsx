'use client";';

import { Box } from "@chakra-ui/react";
import Link from "next/link";
import NavLink from "./nav-link";
import '@/app/globals.css';

export default function Header() {
  return (
    <header id="main-header">
      <Box
        bg="salmon"
        p={4}
      >
        <Box as="h4" fontSize="md" fontWeight="bold">
          <Link href="/">TMDB Next.js</Link>
        </Box>
        <Box display="flex" gap={4} as="nav">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/movies">Movies</NavLink>
        </Box>
      </Box>
    </header>
  );
}
