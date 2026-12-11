import { Heart } from 'lucide-react';
import { useFavorites } from '../hooks/useMovies';

/**
 * Bouton cœur pour ajouter / retirer un film des favoris.
 * variant "icon" (sur les cartes) ou "full" (avec texte, page détails).
 */
export default function FavoriteButton({ movie, variant = 'icon' }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(movie.id);
  const label = active
    ? `Retirer « ${movie.titre} » des favoris`
    : `Ajouter « ${movie.titre} » aux favoris`;

  const handleClick = (event) => {
    // La carte entière est cliquable : on évite de déclencher la navigation
    event.preventDefault();
    event.stopPropagation();
    toggleFavorite(movie.id);
  };

  return (
    <button
      type="button"
      className={`fav-btn fav-btn--${variant} ${active ? 'is-active' : ''}`}
      aria-pressed={active}
      aria-label={label}
      title={label}
      onClick={handleClick}
    >
      <Heart className="fav-btn__icon" size={variant === 'full' ? 18 : 18} aria-hidden="true" />
      {variant === 'full' && <span>{active ? 'Dans mes favoris' : 'Ajouter aux favoris'}</span>}
    </button>
  );
}
