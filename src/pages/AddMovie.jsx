import { useNavigate } from 'react-router-dom';
import MovieForm from '../components/MovieForm';
import { useMovies } from '../hooks/useMovies';

export default function AddMovie() {
  const navigate = useNavigate();
  const { addMovie } = useMovies();

  // Appelée par MovieForm uniquement si toutes les validations passent.
  // En cas d'erreur, MovieForm affiche le message renvoyé.
  const handleSubmit = async (values) => {
    const created = await addMovie(values);
    navigate('/films', { state: { flash: `« ${created.titre} » a été ajouté au catalogue.` } });
  };

  return (
    <div className="form-page container">
      <header className="page-head page-head--form">
        <div className="page-head__main">
          <p className="kicker">Rubrique 04 — Nouvelle fiche</p>
          <h1 className="page-title">
            Ajouter <em>un film</em>
          </h1>
        </div>
        <p className="page-head__lead">
          Renseignez la fiche du film. L'aperçu se met à jour pendant la saisie&nbsp;; le film sera enregistré dans
          l'API puis affiché dans le catalogue.
        </p>
      </header>

      <MovieForm onSubmit={handleSubmit} submitLabel="Ajouter le film" onCancel={() => navigate('/films')} />
    </div>
  );
}
