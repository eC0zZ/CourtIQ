
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  Users,
  GitCompareArrows,
  Heart,
  ArrowUpRight,
  Star,
  Clock
} from 'lucide-react';

import Leaders from './components/Leaders';
import Scoreboard from './components/Scoreboard';
import UpcomingGames from './components/UpcomingGames';

import { useFavorites } from '../../hooks/useFavorites';
import { getLeagueLeaders } from '../../services/api/espnApi';
import { getComparisons } from '../../services/supabase';

const quickActions = [
  {
    title: 'Explore Players',
    description: 'Browse NBA players and their stats.',
    path: '/players',
    icon: Users
  },
  {
    title: 'Compare Players',
    description: 'Compare two players side by side.',
    path: '/compare',
    icon: GitCompareArrows
  },
  {
    title: 'My Favorites',
    description: 'View your saved favorite players.',
    path: '/favorites',
    icon: Heart
  }
];

const cardStyle =
  'min-w-0 rounded-xl border border-white/10 bg-[#1B1F27] p-5';

const innerCardStyle =
  'rounded-lg bg-[#111318] transition-colors hover:bg-[#292E38]';

function FavoritePlayersWidget() {
  const { favorites } = useFavorites();

  return (
    <section className={`flex h-[310px] min-w-0 flex-col ${cardStyle}`}>
      <div className="mb-5 flex shrink-0 items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Heart size={18} className="shrink-0 text-[#F97316]" />
          <h2 className="font-bold text-white">Favorite Players</h2>
        </div>

        <Link
          to="/favorites"
          className="shrink-0 text-xs text-gray-400 transition hover:text-[#F97316]"
        >
          View all
        </Link>
      </div>

      {favorites.length === 0 ? (
        <div className={`${innerCardStyle} p-5 text-center`}>
          <Heart size={22} className="mx-auto mb-2 text-gray-600" />

          <p className="text-sm leading-relaxed text-gray-400">
            You haven't added any favorite players yet.
          </p>

          <Link
            to="/players"
            className="mt-3 inline-block text-xs font-semibold text-[#F97316] hover:text-orange-300"
          >
            Explore players
          </Link>
        </div>
      ) : (
        <div
          className="min-h-0 flex-1 space-y-2 overflow-y-auto overscroll-contain pr-2"
          style={{ scrollbarGutter: 'stable' }}
        >
          {favorites.map((player) => {
            const name =
              player.name ?? player.displayName ?? 'Unknown player';

            const team =
              typeof player.team === 'string'
                ? player.team
                : player.team?.displayName ?? 'NBA Player';

            const image =
              player.image ??
              player.headshot?.href ??
              player.photo ??
              player.team?.logo;

            return (
              <Link
                key={player.id}
                to={`/players/${player.id}`}
                state={{ teamId: player.teamId ?? player.team?.id }}
                className={`flex min-w-0 items-center gap-3 ${innerCardStyle} p-3`}
              >
                {image ? (
                  <img
                    src={image}
                    alt={name}
                    className="h-10 w-10 shrink-0 rounded-full bg-[#292E38] object-cover"
                  />
                ) : (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#292E38]">
                    <Users size={17} className="text-gray-500" />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-white">
                    {name}
                  </p>
                  <p className="truncate text-xs text-gray-400">{team}</p>
                </div>

                <ArrowUpRight
                  size={15}
                  className="shrink-0 text-gray-600"
                />
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}

function PlayerSpotlight() {
  const {
    data: players = [],
    isLoading,
    isError
  } = useQuery({
    queryKey: ['dashboardPlayerSpotlight'],
    queryFn: () => getLeagueLeaders('points', 1),
    staleTime: 1000 * 60 * 15
  });

  const player = players[0];

  return (
    <section className={`flex h-[310px] min-w-0 flex-col ${cardStyle}`}>
      <div className="mb-5 flex shrink-0 items-center gap-2">
        <Star size={18} className="shrink-0 text-[#F97316]" />
        <h2 className="font-bold text-white">Player Spotlight</h2>
      </div>

      {isLoading ? (
        <div className={`${innerCardStyle} p-5`}>
          <p className="text-sm text-gray-400">Loading player...</p>
        </div>
      ) : isError || !player ? (
        <div className={`${innerCardStyle} p-5`}>
          <p className="text-sm text-gray-400">
            Player information unavailable.
          </p>
        </div>
      ) : (
        <Link
          to={`/players/${player.id}`}
          state={{ teamId: player.teamId }}
          className={`flex min-w-0 items-center gap-4 ${innerCardStyle} p-4`}
        >
          {player.image ? (
            <img
              src={player.image}
              alt={player.name}
              className="h-14 w-14 shrink-0 rounded-full bg-[#292E38] object-cover"
            />
          ) : (
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#292E38]">
              <Users className="text-gray-500" />
            </div>
          )}

          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F97316]">
              Scoring leader
            </p>

            <p className="mt-1 truncate font-bold text-white">
              {player.name}
            </p>

            <p className="truncate text-xs text-gray-400">
              {player.team}
            </p>
          </div>

          <div className="shrink-0 text-right">
            <p className="text-xl font-bold tabular-nums text-[#F97316]">
              {player.value.toFixed(1)}
            </p>
            <p className="text-xs text-gray-400">PPG</p>
          </div>
        </Link>
      )}

      <p className="mt-auto pt-4 text-xs leading-relaxed text-gray-400">
        Current NBA scoring leader by points per game.
      </p>
    </section>
  );
}

function RecentComparisonsWidget() {
  const {
    data: comparisons = [],
    isLoading,
    isError,
    error
  } = useQuery({
    queryKey: ['comparisons'],
    queryFn: getComparisons,
    staleTime: 1000 * 60
  });

  const recentComparisons = comparisons.slice(0, 3);

  return (
    <section className={cardStyle}>
      <div className="mb-5 flex min-h-7 items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Clock size={18} className="shrink-0 text-[#F97316]" />
          <h2 className="font-bold text-white">Recent Comparisons</h2>
        </div>

        <Link
          to="/compare"
          className="shrink-0 text-xs text-gray-400 transition hover:text-[#F97316]"
        >
          Compare players
        </Link>
      </div>

      {isLoading ? (
        <div className={`${innerCardStyle} p-4`}>
          <p className="text-sm text-gray-400">
            Loading comparisons...
          </p>
        </div>
      ) : isError ? (
        <div className={`${innerCardStyle} p-4`}>
          <p className="text-sm text-red-400">
            Could not load comparisons.
          </p>
          <p className="mt-1 break-words text-xs text-gray-400">
            {error?.message || 'Unknown error.'}
          </p>
        </div>
      ) : recentComparisons.length === 0 ? (
        <div className={`${innerCardStyle} p-5 text-center`}>
          <GitCompareArrows
            size={22}
            className="mx-auto mb-2 text-gray-600"
          />

          <p className="text-sm text-gray-400">
            No saved comparisons yet.
          </p>

          <Link
            to="/compare"
            className="mt-3 inline-block text-xs font-semibold text-[#F97316] hover:text-orange-300"
          >
            Compare players
          </Link>
        </div>
      ) : (
        <div className="space-y-2">
          {recentComparisons.map((comparison) => (
            <Link
              key={comparison.id}
              to="/compare"
              state={{ comparison }}
              className={`block min-w-0 ${innerCardStyle} p-4`}
            >
              <div className="flex min-w-0 items-center justify-between gap-3">
                <p className="min-w-0 truncate text-sm font-semibold text-white">
                  {comparison.player1_name}
                  <span className="mx-2 text-gray-500">vs</span>
                  {comparison.player2_name}
                </p>

                <span className="shrink-0 text-xs text-gray-400">
                  {new Date(comparison.created_at).toLocaleDateString('en-GB')}
                </span>
              </div>

              <p className="mt-3 text-xs text-gray-400">
                {comparison.player1_stats?.points ?? '--'} PPG
                {' · '}
                {comparison.player2_stats?.points ?? '--'} PPG
              </p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

function Dashboard() {
  return (
    <div className="mx-auto w-full max-w-[1440px] min-w-0 space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Dashboard
        </h1>

        <p className="mt-1 text-sm text-gray-400">
          Your central hub for NBA stats, players and games.
        </p>
      </header>

      {/* Quick Actions */}
      <section>
        <div className="mb-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Quick Actions
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-3">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.path}
                to={action.path}
                className="group flex h-full min-h-[88px] min-w-0 items-center gap-4 rounded-xl border border-white/10 bg-[#1B1F27] p-4 transition hover:border-[#F97316]/50 hover:bg-[#222731]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F97316]/10 text-[#F97316]">
                  <Icon size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-white">
                    {action.title}
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-gray-400">
                    {action.description}
                  </p>
                </div>

                <ArrowUpRight
                  size={17}
                  className="shrink-0 text-gray-600 transition group-hover:text-[#F97316]"
                />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Main Overview */}
      <div className="grid min-w-0 grid-cols-1 items-stretch gap-5 xl:grid-cols-2">
        <div className="min-w-0 [&>section]:h-full">
          <Scoreboard />
        </div>

        <div className="min-w-0 [&>section]:h-full">
          <Leaders />
        </div>
      </div>

      {/* Personal Widgets */}
      <div className="grid min-w-0 grid-cols-1 items-start gap-5 md:grid-cols-2">
        <PlayerSpotlight />
        <FavoritePlayersWidget />
      </div>

      {/* Upcoming Games */}
      <section className="min-w-0">
        <UpcomingGames />
      </section>

      {/* User Activity */}
      <RecentComparisonsWidget />
    </div>
  );
}

export default Dashboard;
