"use client";

import { InputGroup, Input, InputGroupProps } from "@chakra-ui/react";

interface SearchInputProps extends InputGroupProps {}

export default function SearchInput({ ...props }: SearchInputProps) {
  return (
    <InputGroup {...props} w="300px" display={{ base: "none", md: "block" }}>
      <Input h={8} placeholder="Search movie" />
    </InputGroup>
  );
}
