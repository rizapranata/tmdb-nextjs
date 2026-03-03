const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = process.env.NEXT_API_KEY!;

// 3. Disini sbg External API access
export async function tmdbFetch(path: string, params?: Record<string, string>) {
  const searchParams = new URLSearchParams({
    api_key: API_KEY,
    ...params,
  });

  const res = await fetch(`${BASE_URL}${path}?${searchParams}`, {
    next: { revalidate: 60 }, // ISR ready
  });

  if (!res.ok) {
    throw new Error("TMDB request failed");
  }

  return res.json();
}
