// This file contains communication with the OMDB API to fetch movie data.

export interface Movie {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

export interface OMDBSearchResponse {
  Search?: Movie[];
  totalResults?: string;
  Response: "True" | "False";
  Error?: string;
}

export async function searchMovies(query: string): Promise<Movie[]> {
  const apiKey = import.meta.env.VITE_OMBD_API_KEY || import.meta.env.VITE_OMDB_API_KEY || '123d04e8'; // Fallback added since .env doesn't use VITE_ prefix currently

  if (!apiKey) {
    throw new Error("OMDB API key is missing. Please set VITE_OMBD_API_KEY in your environment variables.");
  }

  const encodedQuery = encodeURIComponent(query);
  const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodedQuery}`;

  try {
    console.log(`[OMDB] Sending request for query: "${query}"...`);
    const response = await fetch(url);

    if (!response.ok) {
      console.error(`[OMDB] Fetch failed with status: ${response.status}`);
      throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
    }

    const data: OMDBSearchResponse = await response.json();
    console.log("[OMDB] Response received:", data);

    if (data.Response === "False") {
      console.warn(`[OMDB] API returned False: ${data.Error}`);
      throw new Error(`OMDB API Error: ${data.Error || "No results found."}`);
    }

    console.log(`[OMDB] Successfully parsed ${data.Search?.length || 0} movies.`);
    return data.Search || [];
  } catch (error: any) {
    console.error(`[OMDB] searchMovies error: ${error.message}`);
    if (error.message && (error.message.startsWith("HTTP Error") || error.message.startsWith("OMDB API Error") || error.message.startsWith("OMDB API key"))) {
      throw error;
    }
    throw new Error(`Failed to fetch movies: ${error.message}`);
  }
}
