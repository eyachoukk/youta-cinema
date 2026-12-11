import { createContext, useCallback, useEffect, useMemo, useState } from 'react';

/**
 * FavoritesContext : identifiants des films favoris.
 * Seuls les ID sont stockés dans le localStorage (les films restent dans l'API).
 */
export const FavoritesContext = createContext(null);

const STORAGE_KEY = 'youta-cinema:favoris';

// Lecture sécurisée du localStorage (données absentes ou corrompues)
function readStoredIds() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved.map(String) : [];
  } catch {
    return [];
  }
}

export function FavoritesProvider({ children }) {
  // Initialisation paresseuse : lecture du localStorage une seule fois
  const [favoriteIds, setFavoriteIds] = useState(readStoredIds);

  // Sauvegarde à chaque changement
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  const isFavorite = useCallback((id) => favoriteIds.includes(String(id)), [favoriteIds]);

  const addFavorite = useCallback((id) => {
    setFavoriteIds((current) => (current.includes(String(id)) ? current : [...current, String(id)]));
  }, []);

  const removeFavorite = useCallback((id) => {
    setFavoriteIds((current) => current.filter((item) => item !== String(id)));
  }, []);

  const toggleFavorite = useCallback((id) => {
    setFavoriteIds((current) =>
      current.includes(String(id))
        ? current.filter((item) => item !== String(id))
        : [...current, String(id)]
    );
  }, []);

  const value = useMemo(
    () => ({
      favoriteIds,
      count: favoriteIds.length,
      isFavorite,
      addFavorite,
      removeFavorite,
      toggleFavorite,
    }),
    [favoriteIds, isFavorite, addFavorite, removeFavorite, toggleFavorite]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}
