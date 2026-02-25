// lib/api/tmdb.ts
const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = process.env.NEXT_API_KEY;

export async function fetchPopularMovies(page = 1) {
  const params = new URLSearchParams({
    api_key: API_KEY || "",
    page: page.toString(),
  });

  const res = await fetch(`${BASE_URL}/movie/popular?${params.toString()}`);

  if (!res.ok) {
    throw new Error("Failed to fetch popular movies");
  }

  return res.json();
}
