"use client";

import {
  Box,
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerBody,
  VStack,
  Button,
} from "@chakra-ui/react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const sidebarContent = (
    <VStack align="start" spacing={4}>
      <Button variant="ghost" color="white">Dashboard</Button>
      <Button variant="ghost" color="white">Users</Button>
      <Button variant="ghost" color="white">Settings</Button>
    </VStack>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <Box
        w="250px"
        bg="gray.800"
        color="white"
        p={4}
        display={{ base: "none", md: "block" }}
      >
        {sidebarContent}
      </Box>

      {/* Mobile Sidebar (Drawer) */}
      <Drawer placement="left" onClose={onClose} isOpen={isOpen}>
        <DrawerOverlay />
        <DrawerContent bg="gray.800" color="white">
          <DrawerBody p={4}>{sidebarContent}</DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  );
}