
import { Heart, Users, Trash2 } from 'lucide-react';

import { useFavorites } from '../../hooks/useFavorites';
import FavoriteCard from './components/FavoriteCard';

function Favorites() {
  const { favorites, removeFavorite, clearFavorites } = useFavorites();

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-3">
            <Heart className="text-[#F97316]" size={28} />
            <h1 className="text-3xl font-bold text-white">Favorites</h1>
          </div>

          <p className="mt-2 text-gray-400">
            Your favorite NBA players in one place.
          </p>
        </div>

        {favorites.length > 0 && (
          <button
            type="button"
            onClick={clearFavorites}
            className="flex items-center justify-center gap-2 rounded-lg border border-red-500/20 px-4 py-2.5 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
          >
            <Trash2 size={16} />
            Clear all
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-[#1B1F27] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">Favorite Players</p>
            <Users className="text-[#F97316]" size={20} />
          </div>
          <p className="mt-3 text-3xl font-bold text-white">
            {favorites.length}
          </p>
        </div>
      </div>

      {favorites.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {favorites.map((player) => (
            <FavoriteCard
              key={player.id}
              player={player}
              onRemove={removeFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-[#1B1F27]/50 px-6 py-16 text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F97316]/10">
            <Heart size={30} className="text-[#F97316]" />
          </div>

          <h2 className="text-xl font-semibold text-white">
            No favorite players yet
          </h2>

          <p className="mt-2 max-w-md text-sm text-gray-400">
            Visit the Players page and add your favorite NBA players to see
            them here.
          </p>
        </div>
      )}
    </div>
  );
}

export default Favorites;
