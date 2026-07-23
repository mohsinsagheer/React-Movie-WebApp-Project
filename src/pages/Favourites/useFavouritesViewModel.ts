import { useState, useEffect, useCallback } from 'react';
import type { Movie } from '../../services/omdbMovieService';
import { loadFavourites, deleteFavourite } from './FavouritesModel';
import { useAuth } from '../../context/AuthContext';

export function useFavouritesViewModel() {
  const { user } = useAuth();
  const [favourites, setFavourites] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadMovies = useCallback(async () => {
    if (!user) {
      setFavourites([]);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await loadFavourites(user.uid);
      setFavourites(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load favourites.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  const removeMovie = async (imdbID: string) => {
    if (!user) return;

    setLoading(true);
    setError(null);
    try {
      await deleteFavourite(user.uid, imdbID);
      setFavourites((prev) => prev.filter((movie) => movie.imdbID !== imdbID));
    } catch (err: any) {
      setError(err.message || 'Failed to remove movie from favourites.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMovies();
  }, [loadMovies]);

  return {
    favourites,
    loading,
    error,
    loadMovies,
    removeMovie,
  };
}
