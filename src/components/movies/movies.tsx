"use client";

import { fetchPopularMovies } from "@/services/movies/tmdb";
import { useQuery } from "@tanstack/react-query";

export default function PopularMovies() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["popular-movies", 1],
    queryFn: () => fetchPopularMovies(1),
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading movies</p>;

  return (
    <ul>
      {data.results.map((movie: any) => (
        <li key={movie.id}>{movie.title}</li>
      ))}
    </ul>
  );
}
