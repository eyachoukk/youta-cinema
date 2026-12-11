/**
 * Fonctions de validation réutilisables pour le formulaire des films.
 * Chaque fonction renvoie un message d'erreur en français, ou une chaîne vide si tout va bien.
 */

export const FIRST_FILM_YEAR = 1888; // année du premier film connu (Roundhay Garden Scene)
export const CURRENT_YEAR = new Date().getFullYear();

/** Vérifie qu'un texte obligatoire n'est pas vide. */
export function validateRequired(value, label) {
  return String(value ?? '').trim() === '' ? `${label} est obligatoire.` : '';
}

/** Vrai si la valeur est un nombre (les champs de formulaire renvoient des chaînes). */
export function isNumeric(value) {
  return String(value ?? '').trim() !== '' && !Number.isNaN(Number(value));
}

export function validateYear(value) {
  if (String(value ?? '').trim() === '') return "L'année est obligatoire.";
  if (!isNumeric(value) || !Number.isInteger(Number(value))) return "L'année doit être un nombre entier.";
  const year = Number(value);
  if (year < FIRST_FILM_YEAR || year > CURRENT_YEAR) {
    return `L'année doit être comprise entre ${FIRST_FILM_YEAR} et ${CURRENT_YEAR}.`;
  }
  return '';
}

export function validateDuration(value) {
  if (String(value ?? '').trim() === '') return 'La durée est obligatoire.';
  if (!isNumeric(value)) return 'La durée doit être un nombre.';
  if (Number(value) <= 0) return 'La durée doit être strictement positive.';
  return '';
}

export function validateRating(value) {
  if (String(value ?? '').trim() === '') return 'La note est obligatoire.';
  if (!isNumeric(value)) return 'La note doit être un nombre.';
  const note = Number(value);
  if (note < 0 || note > 10) return 'La note doit être comprise entre 0 et 10.';
  return '';
}

/** Vrai si la chaîne est une adresse web valide en http(s). */
export function isValidUrl(value) {
  try {
    const url = new URL(String(value).trim());
    return (url.protocol === 'http:' || url.protocol === 'https:') && url.hostname.includes('.');
  } catch {
    return false;
  }
}

export function validatePosterUrl(value) {
  if (String(value ?? '').trim() === '') return "L'URL de l'affiche est obligatoire.";
  if (!isValidUrl(value)) return "L'URL de l'affiche doit être une adresse valide (commençant par http:// ou https://).";
  return '';
}

/**
 * Valide un film complet.
 * Renvoie un objet { champ: message } ne contenant que les champs en erreur.
 */
export function validateMovie(movie) {
  const errors = {
    titre: validateRequired(movie.titre, 'Le titre'),
    realisateur: validateRequired(movie.realisateur, 'Le réalisateur'),
    genre: validateRequired(movie.genre, 'Le genre'),
    annee: validateYear(movie.annee),
    duree: validateDuration(movie.duree),
    note: validateRating(movie.note),
    affiche: validatePosterUrl(movie.affiche),
  };

  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message));
}
