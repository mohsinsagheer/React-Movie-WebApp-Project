import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getMovies, initialMovies } from './HomeModel';

export function useHomeViewModel() {
  const [searchParams] = useSearchParams();
  const searchParamQuery = searchParams.get('search') || '';

  // We no longer need local `query` state for the input since it's removed from HomeView
  // but we can still expose the active search query to the view if needed.
  const [movies, setMovies] = useState<Awaited<ReturnType<typeof getMovies>>>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchMovies = async () => {
      setLoading(true);
      setError(null);
      try {
        let results;
        if (searchParamQuery) {
          results = await getMovies(searchParamQuery);
        } else {
          results = await initialMovies();
        }
        if (isMounted) setMovies(results);
      } catch (err: any) {
        if (isMounted) setError(err.message || 'An error occurred while loading movies.');
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchMovies();

    return () => {
      isMounted = false;
    };
  }, [searchParamQuery]); // re-run whenever the search query in URL changes

  return {
    query: searchParamQuery, // Just pass the active URL query down
    movies,
    loading,
    error,
  };
}

