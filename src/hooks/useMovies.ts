import { MoviesParams } from "@/types/movie.type";
import { useQuery } from "@tanstack/react-query";

export function useMovies(params: MoviesParams) {
  return useQuery({
    queryKey: ["movies", params],
    queryFn: async () => {
      const query = new URLSearchParams();

      if (params.page) query.append("page", params.page.toString());
      if (params.search) query.append("search", params.search);
      if (params.genre) query.append("genre", params.genre);

      const res = await fetch(`/api/movies?${query.toString()}`);
      return res.json();
    },
    placeholderData: (previousData) => previousData,
  });
}