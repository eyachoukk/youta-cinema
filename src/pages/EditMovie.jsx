import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import MovieForm from '../components/MovieForm';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import { useMovie, useMovies } from '../hooks/useMovies';

export default function EditMovie() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { movie, loading, error, notFound, reload } = useMovie(id);
  const { editMovie } = useMovies();

  const handleSubmit = async (values) => {
    const updated = await editMovie(movie.id, values);
    navigate(`/films/${movie.id}`, { state: { flash: `« ${updated.titre} » a été modifié.` } });
  };

  let content;
  if (loading) {
    content = <Loading variant="form" label="Chargement du film à modifier…" />;
  } else if (notFound) {
    content = (
      <EmptyState kicker="Fiche manquante" title="Film introuvable" text="Impossible de modifier un film qui n'existe pas.">
        <Link to="/films" className="btn btn--primary">
          <ArrowLeft size={18} aria-hidden="true" /> Retour au catalogue
        </Link>
      </EmptyState>
    );
  } else if (error) {
    content = <ErrorMessage message={error} onRetry={reload} />;
  } else {
    // key : le formulaire est recréé si on passe d'un film à un autre
    content = (
      <MovieForm
        key={movie.id}
        initialValues={movie}
        onSubmit={handleSubmit}
        submitLabel="Enregistrer les modifications"
        onCancel={() => navigate(`/films/${movie.id}`)}
      />
    );
  }

  return (
    <div className="form-page container">
      <header className="page-head page-head--form">
        <div className="page-head__main">
          <p className="kicker">Correction de fiche</p>
          <h1 className="page-title">
            Modifier <em>{movie ? movie.titre : 'un film'}</em>
          </h1>
        </div>
        <p className="page-head__lead">
          Les champs sont pré-remplis avec les données de l'API. Les modifications sont enregistrées dès la validation.
        </p>
      </header>

      {content}
    </div>
  );
}
