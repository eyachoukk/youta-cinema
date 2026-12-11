import { useCallback, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react';
import PosterImage from '../components/PosterImage';
import FavoriteButton from '../components/FavoriteButton';
import ConfirmDialog from '../components/ConfirmDialog';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import { useFavorites, useMovie, useMovies } from '../hooks/useMovies';
import { formatDuration, formatRating, padIndex } from '../utils/format';

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { movie, loading, error, notFound, reload } = useMovie(id);
  const { removeMovie } = useMovies();
  const { removeFavorite } = useFavorites();

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  const closeDialog = useCallback(() => setConfirmOpen(false), []);

  const handleDelete = async () => {
    setDeleting(true);
    setDeleteError(null);
    try {
      await removeMovie(movie.id);
      removeFavorite(movie.id); // un film supprimé ne doit plus rester en favori
      navigate('/films', { state: { flash: `« ${movie.titre} » a été supprimé du catalogue.` } });
    } catch (err) {
      setDeleteError(err.message);
      setDeleting(false);
      setConfirmOpen(false);
    }
  };

  if (loading) {
    return (
      <div className="container details-page">
        <Loading variant="details" label="Chargement de la fiche…" />
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="container details-page">
        <EmptyState
          kicker="Fiche manquante"
          title="Film introuvable"
          text="Ce film n'existe pas ou a été retiré du catalogue."
        >
          <Link to="/films" className="btn btn--primary">
            <ArrowLeft size={18} aria-hidden="true" /> Retour au catalogue
          </Link>
        </EmptyState>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container details-page">
        <ErrorMessage message={error} onRetry={reload} />
      </div>
    );
  }

  const note = Number(movie.note);
  const notePercent = Number.isFinite(note) ? Math.max(0, Math.min(100, note * 10)) : 0;

  return (
    <article className="details">
      {/* Fond : l'affiche floutée, très atténuée */}
      <div className="details__backdrop" aria-hidden="true" style={{ backgroundImage: `url("${movie.affiche}")` }} />

      <div className="container">
        <nav className="details__topbar" aria-label="Fil d'Ariane">
          <Link to="/films" className="btn btn--link">
            <ArrowLeft size={18} aria-hidden="true" /> Retour au catalogue
          </Link>
          <span className="details__folio">Fiche N° {padIndex(movie.id)}</span>
        </nav>

        {deleteError && (
          <div className="form-alert" role="alert">
            <strong>La suppression a échoué.</strong>
            <p>{deleteError}</p>
          </div>
        )}

        <div className="details__layout">
          <figure className="details__poster">
            <div className="details__poster-frame">
              <PosterImage src={movie.affiche} title={movie.titre} eager />
            </div>
            <figcaption>Affiche — {movie.titre} ({movie.annee})</figcaption>
          </figure>

          <div className="details__content">
            <p className="kicker">{movie.genre}</p>
            <h1 className="details__title">{movie.titre}</h1>
            <p className="details__byline">
              Un film de <strong>{movie.realisateur}</strong>
            </p>

            <div className="details__score" aria-label={`Note : ${formatRating(movie.note)} sur 10`}>
              <span className="details__score-value">{formatRating(movie.note)}</span>
              <span className="details__score-scale">
                <span className="details__score-label">Note de la rédaction · sur 10</span>
                <span className="details__score-bar" aria-hidden="true">
                  <span style={{ width: `${notePercent}%` }} />
                </span>
              </span>
            </div>

            <dl className="details__facts">
              <div>
                <dt>Réalisateur</dt>
                <dd>{movie.realisateur}</dd>
              </div>
              <div>
                <dt>Genre</dt>
                <dd>{movie.genre}</dd>
              </div>
              <div>
                <dt>Année de sortie</dt>
                <dd>{movie.annee}</dd>
              </div>
              <div>
                <dt>Durée</dt>
                <dd>
                  {formatDuration(movie.duree)} <small>({movie.duree} min)</small>
                </dd>
              </div>
            </dl>

            <div className="details__actions">
              <FavoriteButton movie={movie} variant="full" />
              <Link to={`/films/modifier/${movie.id}`} className="btn btn--outline">
                <Pencil size={17} aria-hidden="true" /> Modifier
              </Link>
              <button type="button" className="btn btn--danger-ghost" onClick={() => setConfirmOpen(true)}>
                <Trash2 size={17} aria-hidden="true" /> Supprimer
              </button>
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Supprimer ce film ?"
        message={`« ${movie.titre} » sera définitivement retiré du catalogue. Cette action est irréversible.`}
        confirmLabel="Oui, supprimer"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={closeDialog}
      />
    </article>
  );
}
