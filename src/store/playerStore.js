
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const usePlayerStore = create(
  persist(
    (set, get) => ({
      favorites: [],

      addFavorite: (player) => {
        const alreadyFavorite = get().favorites.some(
          (favorite) => String(favorite.id) === String(player.id)
        );

        if (alreadyFavorite) return;

        set((state) => ({
          favorites: [...state.favorites, player]
        }));
      },

      removeFavorite: (playerId) => {
        set((state) => ({
          favorites: state.favorites.filter(
            (player) => String(player.id) !== String(playerId)
          )
        }));
      },

      isFavorite: (playerId) => {
        return get().favorites.some(
          (favorite) => String(favorite.id) === String(playerId)
        );
      },

      toggleFavorite: (player) => {
        const isAlreadyFavorite = get().isFavorite(player.id);

        if (isAlreadyFavorite) {
          get().removeFavorite(player.id);
        } else {
          get().addFavorite(player);
        }
      },

      clearFavorites: () => set({ favorites: [] })
    }),
    {
      name: 'courtiq-favorites',
      storage: createJSONStorage(() => localStorage)
    }
  )
);

export default usePlayerStore;
