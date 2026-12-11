
import { Link } from 'react-router';
import { X, UserRound } from 'lucide-react';

function FavoriteCard({ player, onRemove }) {
  const stats = player.stats || {};

  return (
    <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#1B1F27] p-5 transition hover:border-[#F97316]/50">
      <button
        type="button"
        onClick={() => onRemove(player.id)}
        aria-label={`Remove ${player.name} from favorites`}
        className="absolute right-4 top-4 rounded-lg p-2 text-gray-500 transition hover:bg-red-500/10 hover:text-red-400"
      >
        <X size={18} />
      </button>

      <div className="flex items-center gap-4">
        {player.image ? (
          <img
            src={player.image}
            alt={player.name}
            className="h-16 w-16 rounded-full bg-[#292E38] object-cover"
          />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#292E38] text-gray-400">
            <UserRound size={28} />
          </div>
        )}

        <div className="min-w-0">
          <h3 className="truncate pr-8 text-lg font-semibold text-white">
            {player.name}
          </h3>
          <p className="truncate text-sm text-gray-400">
            {player.team || 'Unknown team'}
          </p>
          <p className="mt-1 text-xs text-gray-500">
            {player.position || 'N/A'}
            {player.number ? ` · #${player.number}` : ''}
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
        <div>
          <p className="text-xs text-gray-500">PPG</p>
          <p className="mt-1 font-semibold text-white">
            {stats.points ?? '—'}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500">RPG</p>
          <p className="mt-1 font-semibold text-white">
            {stats.rebounds ?? '—'}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500">APG</p>
          <p className="mt-1 font-semibold text-white">
            {stats.assists ?? '—'}
          </p>
        </div>
      </div>

      <Link
        to={`/players/${player.id}`}
        className="mt-5 block w-full rounded-lg bg-[#292E38] px-4 py-2.5 text-center text-sm font-medium text-gray-300 transition hover:bg-[#F97316] hover:text-white"
      >
        View Player
      </Link>
    </div>
  );
}

export default FavoriteCard;
