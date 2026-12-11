import { memo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import PosterImage from './PosterImage';
import FavoriteButton from './FavoriteButton';
import { formatDuration, formatRating, padIndex } from '../utils/format';

/**
 * Carte "éditoriale" d'un film : affiche avec numéro de sommaire,
 * tampon de note, genre en petites capitales et titre en serif.
 */
function MovieCard({ movie, index }) {
  const detailsUrl = `/films/${movie.id}`;

  return (
    <article className="movie-card">
      <div className="movie-card__frame">
        <Link to={detailsUrl} className="movie-card__poster" tabIndex={-1} aria-hidden="true">
          <PosterImage src={movie.affiche} title={movie.titre} />
        </Link>

        {index !== undefined && <span className="movie-card__index">{padIndex(index + 1)}</span>}

        <div className="movie-card__fav">
          <FavoriteButton movie={movie} />
        </div>

        <span className="movie-card__stamp" aria-label={`Note : ${formatRating(movie.note)} sur 10`}>
          <strong>{formatRating(movie.note)}</strong>
          <small>/10</small>
        </span>
      </div>

      <div className="movie-card__body">
        <p className="movie-card__meta">
          <span className="movie-card__genre">{movie.genre}</span>
          <span className="movie-card__year">{movie.annee}</span>
        </p>
        <h3 className="movie-card__title">
          <Link to={detailsUrl}>{movie.titre}</Link>
        </h3>
        <p className="movie-card__director">
          de {movie.realisateur} <span aria-hidden="true">·</span> {formatDuration(movie.duree)}
        </p>
        <Link to={detailsUrl} className="movie-card__more" aria-label={`Voir les détails de ${movie.titre}`}>
          Lire la fiche <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

// memo : la carte ne se ré-affiche que si le film change
export default memo(MovieCard);
