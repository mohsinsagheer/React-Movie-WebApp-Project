import { searchMovies, type Movie } from '../../services/omdbMovieService';

// HomeModel will later contain home-specific data types and business logic.
export interface HomeModel {
  // Placeholder for home model data structure
}

export async function getMovies(query: string): Promise<Movie[]> {
  const cleanedQuery = query.trim();

  if (cleanedQuery.length < 2) {
    return [];
  }

  return await searchMovies(cleanedQuery);
}

const SEED_KEYWORDS = [
  "Batman", "Avengers", "Harry Potter", "Star Wars",
  "Spider-Man", "Marvel", "Disney", "Matrix",
  "Lord of the Rings", "Mission Impossible",
  "Pixar", "Horror", "Comedy", "Action"
];

// Helper function to shuffle an array (Fisher-Yates)
function shuffleArray<T>(array: T[]): T[] {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

export async function initialMovies(): Promise<Movie[]> {
  // Shuffle keywords to get random selections every time
  const shuffledKeywords = shuffleArray(SEED_KEYWORDS);
  // Pick a few keywords to try and guarantee at least 20 unique results (4 is usually safe)
  const selectedKeywords = shuffledKeywords.slice(0, 4);

  // Execute requests in parallel
  const resultsArray = await Promise.all(
    selectedKeywords.map(keyword => searchMovies(keyword).catch(() => []))
  );

  // Merge all results into a single array
  const mergedMovies = resultsArray.flat();

  // Remove duplicate movies using IMDb ID
  const uniqueMoviesMap = new Map<string, Movie>();
  mergedMovies.forEach(movie => {
    if (!uniqueMoviesMap.has(movie.imdbID)) {
      uniqueMoviesMap.set(movie.imdbID, movie);
    }
  });

  let uniqueMovies = Array.from(uniqueMoviesMap.values());

  // Shuffle the final array
  uniqueMovies = shuffleArray(uniqueMovies);

  // Return exactly 20 unique movies
  return uniqueMovies.slice(0, 20);
}


