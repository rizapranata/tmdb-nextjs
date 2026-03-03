import Dashboard from "@/components/movies/dashboard-page";
import { getPopularMovies } from "@/lib/tmdb/movies";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";

export default async function HomePage() {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({ // 1. fetching data pertama kemudian ke /tmdb/client.ts
    queryKey: ["popular-movies", 1],
    queryFn: () => getPopularMovies(1),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Dashboard />
    </HydrationBoundary>
  );
}

// life sycle get data dari RFC

// RSC
//   ↓ prefetch
// lib/tmdb (server only)
//   ↓
// HydrationBoundary
//   ↓
// Client UI
//   ↓
// TanStack Query
//   ↓
// Route Handler
//   ↓
// lib/tmdb
//   ↓
// TMDB API