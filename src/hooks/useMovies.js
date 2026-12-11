import { useContext, useEffect, useState } from 'react';
import { MovieContext } from '../context/MovieContext';
import { FavoritesContext } from '../context/FavoritesContext';
import { getMovieById } from '../services/movieService';

/** Accès au contexte des films. */
export function useMovies() {
  const context = useContext(MovieContext);
  if (!context) throw new Error('useMovies doit être utilisé dans <MovieProvider>.');
  return context;
}

/** Accès au contexte des favoris. */
export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites doit être utilisé dans <FavoritesProvider>.');
  return context;
}

/**
 * Charge un film précis depuis l'API (GET /movies/:id).
 * Renvoie { movie, loading, error, notFound, reload }.
 */
export function useMovie(id) {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false; // évite de modifier l'état si le composant a changé entre-temps

    async function load() {
      setLoading(true);
      setError(null);
      setNotFound(false);
      try {
        const data = await getMovieById(id);
        if (!ignore) setMovie(data);
      } catch (err) {
        if (ignore) return;
        setMovie(null);
        if (err.status === 404) setNotFound(true);
        else setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [id, attempt]);

  return { movie, loading, error, notFound, reload: () => setAttempt((n) => n + 1) };
}
