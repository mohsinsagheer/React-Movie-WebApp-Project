import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Movie } from '../../services/omdbMovieService';
import { saveFavourite } from '../../pages/Favourites/FavouritesModel';
import { useAuth } from '../../context/AuthContext';

export function useMovieCardViewModel(movie: Movie) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isFavoriting, setIsFavoriting] = useState(false);
  const [favorited, setFavorited] = useState(false);

  const handleFavoriteClick = async () => {
    if (favorited || isFavoriting) return;

    // Unauthenticated user clicking favourite button redirects to favourites page
    if (!user) {
      navigate('/favourites');
      return;
    }

    setIsFavoriting(true);
    try {
      await saveFavourite(user.uid, movie);
      setFavorited(true);
    } catch (error) {
      console.error('Failed to save favourite:', error);
      alert('Failed to save to favourites.');
    } finally {
      setIsFavoriting(false);
    }
  };

  return {
    isFavoriting,
    favorited,
    handleFavoriteClick,
  };
}
