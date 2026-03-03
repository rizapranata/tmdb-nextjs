"use client";

import {
  Box,
  Button,
  Center,
  HStack,
  SimpleGrid,
  Text,
  VStack,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import { useState } from "react";
import { usePopularMovies } from "@/hooks/usePopularMovies";
import Image from "next/image";
import { AppContainer } from "../layout/AppContainer";

export default function PopularMovies() {
  const [page, setPage] = useState(1);

  const { data, isLoading, error } = usePopularMovies(page);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading movies</p>;

  return (
    <AppContainer>
      <SimpleGrid
        minChildWidth={{ base: "100px", md: "130px", lg: "150px" }}
        columns={{ base: 3, md: 4, lg: 4 }}
        spacing={3}
        pt={20}
      >
        {data?.results.map((movie: any) => (
          <VStack key={movie.id} borderRadius="sm" bg="gray.100">
            <Image
              src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
              alt={movie.title}
              width={150}
              height={200}
            />
            <Box w="100%" px={2}>
              <Text fontWeight="medium" fontSize="small">
                {movie.title}
              </Text>
              <Text fontSize="small">{movie.release_date}</Text>
            </Box>
          </VStack>
        ))}
      </SimpleGrid>
      <Box display="flex" justifyContent="end" gap={5} pt={5}>
        <Button onClick={() => setPage((p) => Math.max(p - 1, 1))}>Prev</Button>
        <Button onClick={() => setPage((p) => p + 1)}>Next</Button>
      </Box>
    </AppContainer>
  );
}
