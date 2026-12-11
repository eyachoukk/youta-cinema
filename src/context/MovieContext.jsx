import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import * as movieService from '../services/movieService';

/**
 * MovieContext : état global des films récupérés depuis l'API.
 * - movies  : liste des films
 * - loading : chargement en cours
 * - error   : message d'erreur éventuel
 * - refresh / addMovie / editMovie / removeMovie : opérations qui passent par l'API
 */
export const MovieContext = createContext(null);

export function MovieProvider({ children }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Recharge toute la liste depuis l'API
  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await movieService.getMovies();
      setMovies(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Premier chargement au démarrage de l'application
  useEffect(() => {
    refresh();
  }, [refresh]);

  // POST puis ajout du film renvoyé par l'API (avec son nouvel id) dans la liste
  const addMovie = useCallback(async (movie) => {
    const created = await movieService.createMovie(movie);
    setMovies((current) => [...current, created]);
    return created;
  }, []);

  // PUT puis remplacement du film modifié dans la liste
  const editMovie = useCallback(async (id, movie) => {
    const updated = await movieService.updateMovie(id, movie);
    setMovies((current) =>
      current.map((item) => (String(item.id) === String(id) ? updated : item))
    );
    return updated;
  }, []);

  // DELETE puis retrait du film de la liste
  const removeMovie = useCallback(async (id) => {
    await movieService.deleteMovie(id);
    setMovies((current) => current.filter((item) => String(item.id) !== String(id)));
  }, []);

  const value = useMemo(
    () => ({ movies, loading, error, refresh, addMovie, editMovie, removeMovie }),
    [movies, loading, error, refresh, addMovie, editMovie, removeMovie]
  );

  return <MovieContext.Provider value={value}>{children}</MovieContext.Provider>;
}
