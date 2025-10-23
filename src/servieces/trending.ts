import tmdb from "../api/tmdb";

export type MediaType = "all" | "movie" | "tv" | "person";
export type TimeWindow = "day" | "week";

export async function fetchTrending(
  media: MediaType = "all",
  win: TimeWindow = "day"
) {
  const { data } = await tmdb.get(`/trending/${media}/${win}`);
  return data.results as any[];
}
