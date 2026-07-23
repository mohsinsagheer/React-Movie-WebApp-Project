import { useHomeViewModel } from './useHomeViewModel';
import { MovieCard } from '../../components/MovieCard/MovieCard';
import './HomeView.css';

function HomeView() {
  const { query, movies, loading, error } = useHomeViewModel();

  return (
    <main className="home-view">
      {query && <h2 className="home-view__title">Search Results for "{query}"</h2>}

      {error && <div className="home-view__error">{error}</div>}

      {loading ? (
        <div className="home-view__loading">Loading movies...</div>
      ) : (
        <div className="home-view__grid">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </main>
  );
}

export default HomeView;
