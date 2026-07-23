import type { Movie } from '../../services/omdbMovieService';
import { useMovieCardViewModel } from './useMovieCardViewModel';
import './MovieCard.css';

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const { isFavoriting, favorited, handleFavoriteClick } = useMovieCardViewModel(movie);

  return (
    <div className="movie-card">
      <div className="movie-card__poster-wrapper">
        {movie.Poster !== 'N/A' ? (
          <img
            src={movie.Poster}
            alt={`${movie.Title} poster`}
            className="movie-card__poster"
          />
        ) : (
          <div className="movie-card__no-poster">
            No Poster
          </div>
        )}
      </div>

      <div className="movie-card__content">
        <h3 className="movie-card__title">{movie.Title}</h3>
        <div className="movie-card__meta">
          <span>Year: {movie.Year}</span>
          <span className="movie-card__type">{movie.Type}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={handleFavoriteClick}
        disabled={isFavoriting || favorited}
        className={`movie-card__fav-btn ${favorited ? 'movie-card__fav-btn--favorited' : ''}`}
      >
        <span className="movie-card__heart-icon">❤️</span>
        <span>{isFavoriting ? 'Adding...' : favorited ? 'Favorited' : 'Favorite'}</span>
      </button>
    </div>
  );
}
