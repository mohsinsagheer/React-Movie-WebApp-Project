import type { Movie } from '../../services/omdbMovieService';
import { getFavourites, addFavourite, removeFavourite } from '../../services/firebaseService';

/**
 * Loads all favourite movies for a specific user from Firebase.
 */
export async function loadFavourites(userId: string): Promise<Movie[]> {
  return getFavourites(userId);
}

/**
 * Saves a movie to favourites for a specific user in Firebase.
 */
export async function saveFavourite(userId: string, movie: Movie): Promise<void> {
  return addFavourite(userId, movie);
}

/**
 * Deletes a movie from favourites for a specific user in Firebase using its imdbID.
 */
export async function deleteFavourite(userId: string, imdbID: string): Promise<void> {
  return removeFavourite(userId, imdbID);
}
