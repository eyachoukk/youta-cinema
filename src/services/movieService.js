/**
 * Service d'accès à l'API REST des films.
 * Toutes les requêtes Fetch de l'application passent par ce fichier.
 *
 * API fournie : projet "api-films" (json-server), ressource /movies
 * Structure d'un film : { id, titre, realisateur, genre, annee, duree, note, affiche }
 */

// Adresse de base lue dans le fichier .env (voir .env.example)
const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000/movies').replace(/\/+$/, '');

/** Erreur personnalisée qui garde le code HTTP (404, 400, 500...). */
export class ApiError extends Error {
  constructor(message, status = 0, details = []) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

/**
 * Fonction générique : envoie une requête et renvoie le JSON de la réponse.
 * Gère les erreurs réseau, les erreurs HTTP et les réponses invalides.
 */
async function request(path = '', options = {}) {
  let response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    // fetch échoue uniquement si le serveur est injoignable (API arrêtée, mauvaise URL...)
    throw new ApiError(
      "Impossible de joindre l'API. Vérifiez que le serveur des films est bien lancé (npm start dans le dossier api-films).",
      0
    );
  }

  // Lecture du corps (peut être vide, par exemple après certains DELETE)
  const text = await response.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      throw new ApiError("La réponse de l'API est invalide (JSON attendu).", response.status);
    }
  }

  if (!response.ok) {
    if (response.status === 404) {
      throw new ApiError('Film introuvable.', 404);
    }
    if (response.status === 400 && data && Array.isArray(data.errors)) {
      throw new ApiError("Les données envoyées ont été refusées par l'API.", 400, data.errors);
    }
    throw new ApiError(`Erreur du serveur (code ${response.status}).`, response.status);
  }

  return data;
}

/** Prépare un objet film propre avant l'envoi (types numériques, espaces retirés). */
function toPayload(movie) {
  return {
    titre: movie.titre.trim(),
    realisateur: movie.realisateur.trim(),
    genre: movie.genre.trim(),
    annee: Number(movie.annee),
    duree: Number(movie.duree),
    note: Number(movie.note),
    affiche: movie.affiche.trim(),
  };
}

/** GET /movies — liste de tous les films */
export async function getMovies() {
  const data = await request();
  if (!Array.isArray(data)) {
    throw new ApiError("La réponse de l'API est invalide : une liste de films était attendue.");
  }
  return data;
}

/** GET /movies/:id — un film précis */
export async function getMovieById(id) {
  const data = await request(`/${encodeURIComponent(id)}`);
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new ApiError('Film introuvable.', 404);
  }
  return data;
}

/** POST /movies — ajout d'un film (l'id est généré par l'API) */
export function createMovie(movie) {
  return request('', {
    method: 'POST',
    body: JSON.stringify(toPayload(movie)),
  });
}

/** PUT /movies/:id — remplacement complet d'un film */
export function updateMovie(id, movie) {
  return request(`/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(toPayload(movie)),
  });
}

/** DELETE /movies/:id — suppression d'un film */
export async function deleteMovie(id) {
  await request(`/${encodeURIComponent(id)}`, { method: 'DELETE' });
  return id;
}

export { API_URL };
