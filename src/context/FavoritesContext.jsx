import { createContext, useContext } from 'react';
import { usePersistentState } from '../hooks/usePersistentState.js';

const FavoritesContext = createContext(null);

/** Favoritos (SRP + ISP: quien solo necesita favoritos no depende del carrito). */
export function FavoritesProvider({ storage, children }) {
  const [favorites, setFavorites] = usePersistentState(storage, 'favorites', []);
  const isFavorite = (id) => favorites.includes(id);
  const toggleFavorite = (id) => setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  return <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>{children}</FavoritesContext.Provider>;
}

export const useFavorites = () => useContext(FavoritesContext);
