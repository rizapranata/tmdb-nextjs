'use client";';

import {
  Flex,
  IconButton,
  Box,
  VStack,
  Button,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerOverlay,
} from "@chakra-ui/react";
import NavLink from "./nav-link";
import "@/app/globals.css";
import SearchInput from "../ui/search-input";

interface NavbarProps {
  onOpen: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function Navbar({ onOpen, onClose, isOpen }: NavbarProps) {
  const sidebarContent = (
    <VStack align="start" spacing={4}>
      <Button variant="ghost" color="white">
        MOVIES
      </Button>
      <Button variant="ghost" color="white">
        TV SHOWS
      </Button>
      <Button variant="ghost" color="white">
        LOGIN
      </Button>
    </VStack>
  );

  return (
    <Box
      as="header"
      px={{ base: 4, md: 20, lg: 40, xl: 60 }}
      alignContent="center"
      h="60px"
      borderBottom="1px"
      borderColor="gray.200"
      bg="gray.50"
      position="sticky"
      zIndex="1000"
    >
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Box as="span" fontWeight="bold" fontSize="xl" mr={1}>
          <NavLink href="/">TMDB</NavLink>
        </Box>
        <IconButton
          aria-label="Open menu"
          icon={
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2z" />
            </svg>
          }
          display={{ base: "flex", md: "none" }}
          onClick={onOpen}
        />
        <Box
          as="span"
          mr={1}
          gap={5}
          alignItems="center"
          fontWeight="medium"
          display={{ base: "none", md: "flex" }}
        >
          <SearchInput />
          <NavLink href="/movies">Movies</NavLink>
          <NavLink href="/tvshows">TV Shows</NavLink>
          <NavLink href="/login">Login</NavLink>
        </Box>
      </Box>

      {/* Mobile Sidebar (Drawer) */}
      <Drawer placement="left" onClose={onClose} isOpen={isOpen}>
        <DrawerOverlay />
        <DrawerContent bg="gray.400" color="white">
          <DrawerBody p={2}>{sidebarContent}</DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
}
