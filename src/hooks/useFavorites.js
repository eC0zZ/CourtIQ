
import usePlayerStore from '../store/playerStore';

export function useFavorites() {
  const favorites = usePlayerStore((state) => state.favorites);
  const addFavorite = usePlayerStore((state) => state.addFavorite);
  const removeFavorite = usePlayerStore((state) => state.removeFavorite);
  const toggleFavorite = usePlayerStore((state) => state.toggleFavorite);
  const isFavorite = usePlayerStore((state) => state.isFavorite);
  const clearFavorites = usePlayerStore((state) => state.clearFavorites);

  return {
    favorites,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
    clearFavorites
  };
}
