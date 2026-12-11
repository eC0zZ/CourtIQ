
import { Link } from 'react-router-dom';
import { UserRound, Heart } from 'lucide-react';

import { useFavorites } from '../../../hooks/useFavorites';

function PlayerCard({ player }) {
  const { isFavorite, toggleFavorite } = useFavorites();

  const favorite = isFavorite(player.id);

  function handleFavoriteClick(event) {
    event.preventDefault();
    event.stopPropagation();

    toggleFavorite(player);
  }

  return (
    <Link
      to={`/players/${player.id}`}
      state={{ teamId: player.teamId }}
      className="group relative block rounded-xl border border-white/10 bg-[#1B1F27] p-5 transition hover:-translate-y-1 hover:border-[#F97316]/50"
    >
      <button
        type="button"
        onClick={handleFavoriteClick}
        aria-label={
          favorite
            ? 'Remove from favorites'
            : 'Add to favorites'
        }
        aria-pressed={favorite}
        className={`absolute right-4 top-4 z-10 rounded-lg p-2 transition ${
          favorite
            ? 'bg-[#F97316]/10 text-[#F97316]'
            : 'text-gray-500 hover:bg-white/10 hover:text-[#F97316]'
        }`}
      >
        <Heart
          size={20}
          fill={favorite ? 'currentColor' : 'none'}
        />
      </button>

      <div className="flex items-center gap-4 pr-8">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#292E38]">
          {player.image ? (
            <img
              src={player.image}
              alt={player.name}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : (
            <UserRound size={30} className="text-gray-500" />
          )}
        </div>

        <div className="min-w-0">
          <h3 className="truncate font-semibold text-white group-hover:text-[#F97316]">
            {player.name}
          </h3>

          <p className="mt-1 text-sm text-gray-400">
            {player.team}
          </p>

          <p className="mt-1 text-xs text-gray-500">
            {player.position} · #{player.number}
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
        <div>
          <p className="text-xs text-gray-500">PPG</p>
          <p className="mt-1 font-semibold text-white">
            {player.stats?.points ?? '--'}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500">RPG</p>
          <p className="mt-1 font-semibold text-white">
            {player.stats?.rebounds ?? '--'}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500">APG</p>
          <p className="mt-1 font-semibold text-white">
            {player.stats?.assists ?? '--'}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default PlayerCard;
