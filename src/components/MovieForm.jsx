import { useMemo, useState } from 'react';
import { AlertCircle, ImageOff, Save } from 'lucide-react';
import PosterImage from './PosterImage';
import { useMovies } from '../hooks/useMovies';
import { CURRENT_YEAR, FIRST_FILM_YEAR, isValidUrl, validateMovie } from '../utils/validation';
import { formatDuration, formatRating, getGenres } from '../utils/format';

export const EMPTY_MOVIE = {
  titre: '',
  realisateur: '',
  genre: '',
  annee: '',
  duree: '',
  note: '',
  affiche: '',
};

// Définition des champs : évite de répéter le même JSX sept fois
const FIELDS = [
  { name: 'titre', label: 'Titre', type: 'text', placeholder: 'Ex. In the Mood for Love', wide: true },
  { name: 'realisateur', label: 'Réalisateur', type: 'text', placeholder: 'Ex. Wong Kar-wai' },
  { name: 'genre', label: 'Genre', type: 'text', placeholder: 'Ex. Drame', list: 'genres-list' },
  { name: 'annee', label: 'Année', type: 'number', placeholder: String(CURRENT_YEAR), min: FIRST_FILM_YEAR, max: CURRENT_YEAR, step: 1 },
  { name: 'duree', label: 'Durée (minutes)', type: 'number', placeholder: '98', min: 1, step: 1 },
  { name: 'note', label: 'Note (sur 10)', type: 'number', placeholder: '8.1', min: 0, max: 10, step: 0.1 },
  { name: 'affiche', label: "Affiche (URL de l'image)", type: 'url', placeholder: 'https://…/affiche.jpg', wide: true },
];

/**
 * Formulaire réutilisable pour l'ajout ET la modification d'un film.
 * - initialValues : valeurs de départ (vides pour l'ajout, film existant pour la modification)
 * - onSubmit(values) : fonction asynchrone appelée seulement si le formulaire est valide
 */
export default function MovieForm({ initialValues = EMPTY_MOVIE, onSubmit, submitLabel = 'Enregistrer', onCancel }) {
  const { movies } = useMovies();
  const [values, setValues] = useState(() => toFormValues(initialValues));
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);

  const genres = useMemo(() => getGenres(movies), [movies]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const next = { ...values, [name]: value };
    setValues(next);
    // Après un premier passage sur le champ, l'erreur se met à jour en direct
    if (touched[name]) setErrors(validateMovie(next));
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
    setErrors(validateMovie(values));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError(null);

    const validationErrors = validateMovie(values);
    setErrors(validationErrors);
    setTouched(Object.fromEntries(FIELDS.map((field) => [field.name, true])));

    if (Object.keys(validationErrors).length > 0) {
      // Place le curseur sur le premier champ en erreur
      const firstInvalid = FIELDS.find((field) => validationErrors[field.name]);
      document.getElementById(`field-${firstInvalid.name}`)?.focus();
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(values);
    } catch (err) {
      setServerError({ message: err.message, details: err.details || [] });
      setSubmitting(false);
    }
  };

  const showError = (name) => touched[name] && errors[name];
  const posterIsValid = isValidUrl(values.affiche);

  return (
    <form className="movie-form" onSubmit={handleSubmit} noValidate>
      <div className="movie-form__fields">
        {serverError && (
          <div className="form-alert" role="alert">
            <AlertCircle size={20} aria-hidden="true" />
            <div>
              <strong>L'enregistrement a échoué.</strong>
              <p>{serverError.message}</p>
              {serverError.details.length > 0 && (
                <ul>
                  {serverError.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        <div className="movie-form__grid">
          {FIELDS.map((field, index) => {
            const hasError = showError(field.name);
            return (
              <div key={field.name} className={`field ${field.wide ? 'field--wide' : ''} ${hasError ? 'field--error' : ''}`}>
                <label htmlFor={`field-${field.name}`} className="field__label">
                  <span className="field__num">{String(index + 1).padStart(2, '0')}</span>
                  {field.label}
                  <span className="field__required" aria-hidden="true">*</span>
                </label>
                <input
                  id={`field-${field.name}`}
                  name={field.name}
                  type={field.type}
                  className="field__input"
                  value={values[field.name]}
                  placeholder={field.placeholder}
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  list={field.list}
                  inputMode={field.type === 'number' ? 'decimal' : undefined}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={hasError ? 'true' : 'false'}
                  aria-describedby={hasError ? `error-${field.name}` : undefined}
                  required
                />
                {hasError && (
                  <p id={`error-${field.name}`} className="field__error">
                    {errors[field.name]}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <datalist id="genres-list">
          {genres.map((genre) => (
            <option key={genre} value={genre} />
          ))}
        </datalist>

        <p className="movie-form__hint">
          <span aria-hidden="true">*</span> Tous les champs sont obligatoires.
        </p>

        <div className="movie-form__actions">
          {onCancel && (
            <button type="button" className="btn btn--ghost" onClick={onCancel} disabled={submitting}>
              Annuler
            </button>
          )}
          <button type="submit" className="btn btn--primary" disabled={submitting}>
            {submitting ? <span className="spinner" aria-hidden="true" /> : <Save size={18} aria-hidden="true" />}
            {submitting ? 'Enregistrement…' : submitLabel}
          </button>
        </div>
      </div>

      {/* Aperçu en direct de l'affiche et de la "jaquette" */}
      <aside className="poster-preview" aria-label="Aperçu de l'affiche">
        <p className="poster-preview__kicker">Aperçu</p>
        <div className="poster-preview__frame">
          {posterIsValid ? (
            <PosterImage key={values.affiche} src={values.affiche.trim()} title={values.titre || 'Sans titre'} eager />
          ) : (
            <div className="poster-preview__empty">
              <ImageOff size={28} aria-hidden="true" />
              <span>Collez une URL d'image valide pour voir l'affiche ici.</span>
            </div>
          )}
        </div>
        <div className="poster-preview__caption">
          <span className="poster-preview__genre">{values.genre || 'Genre'}</span>
          <strong className="poster-preview__title">{values.titre || 'Titre du film'}</strong>
          <span className="poster-preview__meta">
            {values.realisateur || 'Réalisateur'} · {values.annee || 'Année'} · {formatDuration(values.duree)} ·{' '}
            {values.note !== '' ? `${formatRating(values.note)}/10` : 'Note'}
          </span>
        </div>
      </aside>
    </form>
  );
}

/** Convertit un film venant de l'API (nombres) en valeurs de formulaire (chaînes). */
function toFormValues(movie) {
  return Object.fromEntries(
    Object.keys(EMPTY_MOVIE).map((key) => [key, movie[key] === undefined || movie[key] === null ? '' : String(movie[key])])
  );
}
