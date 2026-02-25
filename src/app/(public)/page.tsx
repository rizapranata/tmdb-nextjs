import { AppContainer } from "@/components/layout/app-container";
import PopularMovies from "@/components/movies/popular-movies";
import { fetchPopularMovies } from "@/services/movies/tmdb";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";

export default async function HomePage() {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["popular-movies", 1],
    queryFn: () => fetchPopularMovies(1),
  });

  return (
    <AppContainer>
      <h4>Popular Movies</h4>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <PopularMovies />
      </HydrationBoundary>
    </AppContainer>
  );
}
