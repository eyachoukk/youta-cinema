import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Plus, RotateCcw, SearchX } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import GenreFilter from '../components/GenreFilter';
import MovieGrid from '../components/MovieGrid';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import { useMovies } from '../hooks/useMovies';
import { getGenres, normalize } from '../utils/format';

export default function Movies() {
  const { movies, loading, error, refresh } = useMovies();

  // La recherche et le genre sont gardés dans l'URL (?q=...&genre=...) :
  // on peut partager le lien, et le bouton "retour" du navigateur fonctionne.
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const genre = searchParams.get('genre') ?? '';

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next, { replace: true });
  };

  const clearFilters = () => setSearchParams({}, { replace: true });

  const genres = useMemo(() => getGenres(movies), [movies]);
  const counts = useMemo(
    () => Object.fromEntries(genres.map((g) => [g, movies.filter((m) => m.genre === g).length])),
    [genres, movies]
  );

  // Filtrage combiné : titre ET genre
  const filtered = useMemo(() => {
    const search = normalize(query);
    return movies.filter((movie) => {
      const matchTitle = !search || normalize(movie.titre).includes(search);
      const matchGenre = !genre || movie.genre === genre;
      return matchTitle && matchGenre;
    });
  }, [movies, query, genre]);

  const hasFilters = Boolean(query || genre);

  return (
    <div className="catalogue container">
      <header className="page-head">
        <div className="page-head__main">
          <p className="kicker">Rubrique 02</p>
          <h1 className="page-title">
            Le <em>catalogue</em>
          </h1>
        </div>
        <div className="page-head__aside">
          <p className="page-head__lead">
            Tous les films de la revue, tels qu'enregistrés dans l'API. Cherchez un titre, choisissez un genre, ou
            combinez les deux.
          </p>
          <Link to="/films/ajouter" className="btn btn--primary btn--sm">
            <Plus size={16} aria-hidden="true" /> Ajouter un film
          </Link>
        </div>
      </header>

      {!error && (
        <section className="filters" aria-label="Recherche et filtres">
          <SearchBar value={query} onChange={(value) => updateParam('q', value)} />
          <GenreFilter genres={genres} value={genre} counts={counts} onChange={(value) => updateParam('genre', value)} />
          <div className="filters__status">
            <p aria-live="polite">
              {loading ? (
                'Chargement des films…'
              ) : (
                <>
                  <strong>{filtered.length}</strong> film{filtered.length > 1 ? 's' : ''}
                  {hasFilters && ` sur ${movies.length}`}
                  {genre && <> · genre « {genre} »</>}
                  {query && <> · titre contenant « {query} »</>}
                </>
              )}
            </p>
            {hasFilters && (
              <button type="button" className="btn btn--ghost btn--sm" onClick={clearFilters}>
                <RotateCcw size={15} aria-hidden="true" /> Effacer les filtres
              </button>
            )}
          </div>
        </section>
      )}

      {loading && <Loading variant="grid" count={8} label="Chargement du catalogue…" />}

      {!loading && error && <ErrorMessage message={error} onRetry={refresh} />}

      {!loading && !error && movies.length === 0 && (
        <EmptyState
          title="Le catalogue est vide"
          text="L'API ne contient encore aucun film. Ajoutez le premier pour ouvrir la saison."
        >
          <Link to="/films/ajouter" className="btn btn--primary">
            <Plus size={18} aria-hidden="true" /> Ajouter un film
          </Link>
        </EmptyState>
      )}

      {!loading && !error && movies.length > 0 && filtered.length === 0 && (
        <EmptyState
          icon={SearchX}
          kicker="Aucun résultat"
          title="Aucun film ne correspond"
          text="Essayez un autre titre, un autre genre, ou effacez les filtres pour revoir tout le catalogue."
        >
          <button type="button" className="btn btn--primary" onClick={clearFilters}>
            <RotateCcw size={16} aria-hidden="true" /> Effacer les filtres
          </button>
        </EmptyState>
      )}

      {!loading && !error && filtered.length > 0 && <MovieGrid movies={filtered} />}
    </div>
  );
}
