
import { useParams, useLocation, Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

import { usePlayers } from '../../hooks/usePlayers';
import { usePlayer } from '../../hooks/usePlayer';
import { usePlayerGameLog } from '../../hooks/usePlayer';
import { useFavorites } from '../../hooks/useFavorites';

import Loading from '../../components/common/Loading';
import ErrorMessage from '../../components/common/ErrorMessage';

import PlayerGameLog from './components/PlayerGameLog';
import PointsChart from '../../components/charts/PointsChart';
import StatsChart from '../../components/charts/StatsChart';

function PlayerDetails() {
  const { id } = useParams();
  const location = useLocation();

  const { isFavorite, toggleFavorite } = useFavorites();

  const {
    data: gameLog,
    isLoading: isGameLogLoading,
    error: gameLogError
  } = usePlayerGameLog(id);

  const {
    data: players = [],
    isLoading: isPlayersLoading,
    isError: isPlayersError,
    refetch: refetchPlayers
  } = usePlayers();

  const playerFromList = players.find(
    (player) => String(player.id) === String(id)
  );

  const teamId =
    playerFromList?.teamId ??
    location.state?.teamId;

  const {
    data: player,
    isLoading: isPlayerLoading,
    isError: isPlayerError,
    error,
    refetch: refetchPlayer
  } = usePlayer(id, teamId);

  if (isPlayersLoading || (teamId && isPlayerLoading)) {
    return <Loading message="Loading player details..." />;
  }

  if (isPlayersError) {
    return (
      <ErrorMessage
        message="Could not load the player list."
        onRetry={refetchPlayers}
      />
    );
  }

  if (!playerFromList && !teamId) {
    return <ErrorMessage message="Player not found." />;
  }

  if (isPlayerError) {
    return (
      <ErrorMessage
        message={error?.message || 'Could not load player details.'}
        onRetry={refetchPlayer}
      />
    );
  }

  if (!player) {
    return <Loading message="Loading player details..." />;
  }

  const favorite = isFavorite(player.id);

  const statCards = [
    { label: 'Points per game', value: player.stats.points },
    { label: 'Rebounds per game', value: player.stats.rebounds },
    { label: 'Assists per game', value: player.stats.assists },
    { label: 'Steals per game', value: player.stats.steals },
    { label: 'Blocks per game', value: player.stats.blocks },
    { label: 'Field goal %', value: player.stats.fieldGoalPct },
    { label: 'Three point %', value: player.stats.threePointPct },
    { label: 'Free throw %', value: player.stats.freeThrowPct }
  ];

  return (
    <section>
      <Link
        to="/players"
        className="mb-6 inline-block text-sm text-gray-400 transition hover:text-[#F97316]"
      >
        ← Back to players
      </Link>

      <div className="mb-8 rounded-xl border border-white/10 bg-[#1B1F27] p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5">
            {player.image && (
              <img
                src={player.image}
                alt={player.name}
                className="h-28 w-28 shrink-0 rounded-full bg-[#292E38] object-cover"
              />
            )}

            <div className="min-w-0">
              <h1 className="text-3xl font-bold text-white">
                {player.name}
              </h1>

              <p className="mt-2 text-gray-400">
                {player.team}
              </p>

              <p className="mt-1 text-sm text-gray-500">
                {player.position} · #{player.number}
              </p>

              <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-400">
                {player.height && <span>{player.height}</span>}
                {player.weight && <span>{player.weight}</span>}
                {player.age && <span>{player.age} years</span>}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggleFavorite(player)}
            aria-pressed={favorite}
            className={`flex shrink-0 items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-medium transition ${
              favorite
                ? 'border border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316]'
                : 'border border-white/10 bg-[#292E38] text-gray-300 hover:border-[#F97316]/50 hover:text-[#F97316]'
            }`}
          >
            <Heart
              size={18}
              fill={favorite ? 'currentColor' : 'none'}
            />
            {favorite ? 'Remove from Favorites' : 'Add to Favorites'}
          </button>
        </div>
      </div>

      <h2 className="mb-4 text-xl font-bold text-white">
        Season statistics
      </h2>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {statCards.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-white/10 bg-[#1B1F27] p-5"
          >
            <p className="text-sm text-gray-400">
              {stat.label}
            </p>

            <p className="mt-2 text-2xl font-bold text-[#F97316]">
              {stat.value ?? '--'}
              {stat.value !== null &&
                stat.value !== undefined &&
                stat.label.includes('%')
                ? '%'
                : ''}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 space-y-8">
        {isGameLogLoading && (
          <Loading message="Loading game history..." />
        )}

        {gameLogError && (
          <ErrorMessage message="Could not load game history." />
        )}

        {gameLog && (
          <>
            <PointsChart games={gameLog} />
            <StatsChart games={gameLog} />
            <PlayerGameLog games={gameLog} />
          </>
        )}
      </div>
    </section>
  );
}

export default PlayerDetails;
