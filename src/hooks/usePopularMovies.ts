"use client";

import { useQuery, keepPreviousData } from "@tanstack/react-query";

async function fetchPopularMovies(page: number) {
  const res = await fetch(`/api/movies/popular?page=${page}`); // 5. path berasal dari route BFF

  if (!res.ok) {
    throw new Error("Failed to fetch popular movies");
  }

  return res.json();
}

// 4. Gunakan hook di client untuk user data interaction (like pagination, searching, etc)
export function usePopularMovies(page: number) {
  return useQuery({
    queryKey: ["popular-movies", page],
    queryFn: () => fetchPopularMovies(page),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60 * 5,
  });
}
