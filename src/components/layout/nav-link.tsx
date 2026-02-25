"use client";

import { Box } from "@chakra-ui/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
};

export default function NavLink({ href, children }: NavLinkProps) {
  const path = usePathname();
  return (
    <Box color={path.startsWith(href) ? "salmon" : "teal.500"}>
      <Link
        href={href}
        color={path.startsWith(href) ?  "teal.200" : undefined}
      >
        {children}
      </Link>
    </Box>
  );
}
