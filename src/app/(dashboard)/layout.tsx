"use client";

import { useDisclosure } from "@chakra-ui/react";
import { AppContainer } from "@/components/layout/app-container";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <>
      <Navbar onOpen={onOpen} onClose={onClose} isOpen={isOpen} />
      <AppContainer>{children}</AppContainer>
      <Footer />
    </>
  );
}
