import { NextRequest, NextResponse } from "next/server";
import { getPopularMovies } from "@/lib/tmdb/movies";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url); // ambil apapun param dari user
  const page = Number(searchParams.get("page") || "1");

  try {
    const data = await getPopularMovies(page);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch movies" },
      { status: 500 },
    );
  }
}
