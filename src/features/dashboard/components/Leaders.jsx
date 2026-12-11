
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Trophy, UserRound } from 'lucide-react';

import { getLeagueLeaders } from '../../../services/api/espnApi';
import Loading from '../../../components/common/Loading';
import ErrorMessage from '../../../components/common/ErrorMessage';

const categories = [
  { id: 'points', label: 'Points', abbreviation: 'PPG' },
  { id: 'rebounds', label: 'Rebounds', abbreviation: 'RPG' },
  { id: 'assists', label: 'Assists', abbreviation: 'APG' }
];

function Leaders() {
  const [selectedCategory, setSelectedCategory] = useState('points');

  const {
    data: leaders = [],
    isLoading,
    isError,
    error,
    refetch
  } = useQuery({
    queryKey: ['leagueLeaders', selectedCategory],
    queryFn: () => getLeagueLeaders(selectedCategory, 5),
    staleTime: 1000 * 60 * 15
  });

  const currentCategory = categories.find(
    (category) => category.id === selectedCategory
  );

  return (
    <section className="h-full min-w-0 rounded-xl border border-white/10 bg-[#1B1F27] p-5">
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Trophy className="shrink-0 text-[#F97316]" size={20} />
            <h2 className="text-lg font-bold text-white">
              League Leaders
            </h2>
          </div>

          <p className="mt-1 text-xs text-gray-400">
            Top 5 NBA players by statistical category.
          </p>
        </div>

        <div className="flex shrink-0 rounded-lg bg-[#111318] p-1">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedCategory(category.id)}
              className={`rounded-md px-2.5 py-2 text-[11px] font-semibold transition sm:px-3 ${
                selectedCategory === category.id
                  ? 'bg-[#F97316] text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {category.abbreviation}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <Loading message="Loading league leaders..." />
      ) : isError ? (
        <ErrorMessage
          message={error?.message || 'Could not load league leaders.'}
          onRetry={refetch}
        />
      ) : leaders.length > 0 ? (
        <div className="space-y-2">
          {leaders.map((player, index) => (
            <Link
              key={player.id}
              to={`/players/${player.id}`}
              state={{ teamId: player.teamId }}
              className="flex min-w-0 items-center gap-2.5 rounded-lg border border-transparent bg-[#111318] px-3 py-2.5 transition hover:border-[#F97316]/40 hover:bg-[#20242D]"
            >
              <span className="w-5 shrink-0 text-center text-xs font-bold tabular-nums text-gray-500">
                {index + 1}
              </span>

              <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#292E38]">
                {player.image ? (
                  <img
                    src={player.image}
                    alt={player.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <UserRound size={19} className="text-gray-500" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-white">
                  {player.name}
                </p>

                <p className="mt-0.5 truncate text-[11px] text-gray-400">
                  {player.team}
                  {player.position ? ` · ${player.position}` : ''}
                </p>
              </div>

              <div className="shrink-0 text-right">
                <p className="text-base font-bold tabular-nums text-[#F97316]">
                  {player.value.toFixed(1)}
                </p>

                <p className="text-[10px] text-gray-400">
                  {currentCategory.abbreviation}
                </p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="py-8 text-center text-sm text-gray-400">
          No league leaders available.
        </p>
      )}
    </section>
  );
}

export default Leaders;
