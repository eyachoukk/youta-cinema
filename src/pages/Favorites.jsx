import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import MovieGrid from '../components/MovieGrid';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import { useFavorites, useMovies } from '../hooks/useMovies';

export default function Favorites() {
  const { movies, loading, error, refresh } = useMovies();
  const { favoriteIds, count } = useFavorites();

  // Les favoris ne stockent que des ID : on retrouve les films correspondants dans la liste de l'API
  const favorites = useMemo(
    () => movies.filter((movie) => favoriteIds.includes(String(movie.id))),
    [movies, favoriteIds]
  );

  return (
    <div className="favorites container">
      <header className="favorites__head">
        <p className="kicker">Rubrique 03 — Carnet personnel</p>
        <h1 className="page-title favorites__title">
          Mes <em>favoris</em>
          <span className="favorites__count" aria-label={`${count} favori${count > 1 ? 's' : ''}`}>
            {String(count).padStart(2, '0')}
          </span>
        </h1>
        <p className="page-head__lead">
          Les films que vous avez marqués d'un cœur. Ils sont mémorisés dans ce navigateur et restent là après un
          rafraîchissement.
        </p>
      </header>

      {loading && <Loading variant="grid" count={4} label="Chargement des favoris…" />}

      {!loading && error && <ErrorMessage message={error} onRetry={refresh} />}

      {!loading && !error && favorites.length === 0 && (
        <EmptyState
          icon={Heart}
          kicker="Carnet vide"
          title="Aucun favori pour l'instant"
          text="Parcourez le catalogue et touchez le cœur d'une affiche pour la garder ici."
        >
          <Link to="/films" className="btn btn--primary">Parcourir le catalogue</Link>
        </EmptyState>
      )}

      {!loading && !error && favorites.length > 0 && <MovieGrid movies={favorites} />}
    </div>
  );
}
