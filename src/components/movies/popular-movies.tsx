"use client";

import { fetchPopularMovies } from "@/services/movies/tmdb";
import { Box, Grid, Text, Wrap, WrapItem } from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";

export default function PopularMovies() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["popular-movies", 1],
    queryFn: () => fetchPopularMovies(1),
    select: (data) => ({
      movies: data.results,
      totalPages: data.total_pages,
    }),
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading movies</p>;

  return (
    <Wrap mt={4} display="flex" justify="center" spacing={8}>
      {data?.movies.map((movie: any) => (
        <WrapItem key={movie.id} gap={4} alignItems="center">
          <Box borderRadius="md" width="200px">
            <Image
              src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
              alt={movie.title}
              width={150}
              height={200}
            />
            <Text fontWeight="bold">{movie.title}</Text>
            <Text fontSize="sm">{movie.release_date}</Text>
          </Box>
        </WrapItem>
      ))}
    </Wrap>
  );
}
