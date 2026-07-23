import { useFavouritesViewModel } from './useFavouritesViewModel';
import { MovieCard } from '../../components/MovieCard/MovieCard';
import './FavouritesView.css';

function FavouritesView() {
  const { favourites, loading, error, removeMovie } = useFavouritesViewModel();

  return (
    <main className="favourites-view">
      <h1 className="favourites-view__title">My Favourite Movies</h1>

      {error && <div className="favourites-view__error">{error}</div>}

      {loading ? (
        <div className="favourites-view__loading">Loading your favourites...</div>
      ) : favourites.length === 0 ? (
        <div className="favourites-view__empty">
          <p className="favourites-view__empty-title">No favourite movies added yet!</p>
          <p className="favourites-view__empty-subtitle">
            Go back to the homepage to search and add movies to your list.
          </p>
        </div>
      ) : (
        <div className="favourites-view__grid">
          {favourites.map((movie) => (
            <div key={movie.imdbID} className="favourites-view__card-item">
              <div className="favourites-view__card-body">
                <MovieCard movie={movie} />
              </div>
              <button
                type="button"
                onClick={() => removeMovie(movie.imdbID)}
                className="favourites-view__remove-btn"
              >
                Remove from Favourites
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default FavouritesView;
