import { tmdbFetch } from "./client";

// 2. fetching dilakukan server only | sbg External API access
export async function getPopularMovies(page: number) {
  return tmdbFetch("/movie/popular", {
    page: page.toString(),
  });
}
