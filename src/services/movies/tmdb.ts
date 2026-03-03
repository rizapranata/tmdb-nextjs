// lib/api/tmdb.ts
const BASE_URL = "https://api.themoviedb.org/3/movie";
const API_KEY = process.env.NEXT_API_KEY || "";

export async function fetchPopularMovies(page: number, search?: string) {
  const params = new URLSearchParams({
    page: page.toString(),
    ...(search ? { search } : {}),
  });

  console.info("🚀 params:", params)
  const res = await fetch(`${BASE_URL}/popular?api_key=${API_KEY}&${params.toString()}`);


  if (!res.ok) {
    throw new Error("Failed to fetch popular movies");
  }

  return res.json();
}
