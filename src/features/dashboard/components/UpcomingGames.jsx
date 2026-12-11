
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ChevronDown, ChevronUp, CalendarDays } from 'lucide-react';

import { getScoreboard } from '../../../services/api/espnApi';
import Loading from '../../../components/common/Loading';
import ErrorMessage from '../../../components/common/ErrorMessage';

function getDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}${month}${day}`;
}

function UpcomingGames() {
  const [showAll, setShowAll] = useState(false);
  const [today] = useState(() => getDateKey(new Date()));

  const {
    data: games = [],
    isLoading,
    isError,
    error,
    refetch
  } = useQuery({
    queryKey: ['upcomingGames', today],
    queryFn: async () => {
      const dates = Array.from({ length: 7 }, (_, index) => {
        const date = new Date();
        date.setDate(date.getDate() + index + 1);
        return getDateKey(date);
      });

      const results = await Promise.all(
        dates.map((date) => getScoreboard(date))
      );

      return results
        .flatMap((result) => result.events ?? [])
        .sort((a, b) => new Date(a.date) - new Date(b.date));
    },
    staleTime: 1000 * 60 * 15
  });

  if (isLoading) {
    return (
      <section className="min-w-0 rounded-xl border border-white/10 bg-[#1B1F27] p-5">
        <h2 className="mb-4 text-lg font-bold text-white">
          Upcoming Games
        </h2>
        <Loading message="Loading upcoming games..." />
      </section>
    );
  }

  if (isError) {
    return (
      <section className="min-w-0 rounded-xl border border-white/10 bg-[#1B1F27] p-5">
        <h2 className="mb-4 text-lg font-bold text-white">
          Upcoming Games
        </h2>
        <ErrorMessage
          message={error?.message || 'Could not load upcoming games.'}
          onRetry={refetch}
        />
      </section>
    );
  }

  const visibleGames = showAll ? games : games.slice(0, 4);

  return (
    <section className="min-w-0 rounded-xl border border-white/10 bg-[#1B1F27] p-5">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <CalendarDays size={19} className="shrink-0 text-[#F97316]" />
            <h2 className="text-lg font-bold text-white">
              Upcoming Games
            </h2>
          </div>

          <p className="mt-1 text-xs text-gray-400">
            Scheduled NBA games over the next 7 days.
          </p>
        </div>

        <span className="shrink-0 rounded-md bg-[#111318] px-3 py-1.5 text-xs font-semibold text-gray-400">
          {games.length} GAMES
        </span>
      </div>

      {games.length === 0 ? (
        <p className="py-8 text-center text-sm text-gray-400">
          No upcoming games available.
        </p>
      ) : (
        <>
          <div className="space-y-2">
            {visibleGames.map((game) => {
              const competition = game.competitions?.[0];
              const competitors = competition?.competitors ?? [];

              const homeTeam = competitors.find(
                (team) => team.homeAway === 'home'
              );

              const awayTeam = competitors.find(
                (team) => team.homeAway === 'away'
              );

              const gameDate = new Date(game.date);

              const dateLabel = gameDate.toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
                timeZone: 'America/New_York'
              });

              const timeLabel = gameDate.toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
                timeZone: 'America/New_York'
              });

              const venue = competition?.venue?.fullName ?? 'NBA';

              return (
                <div
                  key={game.id}
                  className="grid min-w-0 grid-cols-1 items-center gap-3 rounded-lg border border-white/5 bg-[#111318] p-3 transition hover:border-white/10 sm:grid-cols-[100px_minmax(0,1fr)] lg:grid-cols-[110px_minmax(0,1fr)_180px]"
                >
                  {/* Date and time */}
                  <div className="flex items-center justify-between gap-3 sm:block">
                    <p className="text-sm font-semibold text-white">
                      {dateLabel}
                    </p>

                    <p className="text-xs tabular-nums text-gray-400 sm:mt-1">
                      {timeLabel} ET
                    </p>
                  </div>

                  {/* Teams */}
                  <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2">
                    <div className="flex min-w-0 items-center justify-end gap-2">
                      <span className="truncate text-sm font-semibold text-white">
                        {awayTeam?.team?.abbreviation ?? 'TBD'}
                      </span>

                      {awayTeam?.team?.logo ? (
                        <img
                          src={awayTeam.team.logo}
                          alt=""
                          className="h-7 w-7 shrink-0 object-contain"
                        />
                      ) : (
                        <div className="h-7 w-7 shrink-0 rounded-full bg-[#292E38]" />
                      )}
                    </div>

                    <span className="text-[10px] font-semibold text-gray-500">
                      VS
                    </span>

                    <div className="flex min-w-0 items-center justify-start gap-2">
                      {homeTeam?.team?.logo ? (
                        <img
                          src={homeTeam.team.logo}
                          alt=""
                          className="h-7 w-7 shrink-0 object-contain"
                        />
                      ) : (
                        <div className="h-7 w-7 shrink-0 rounded-full bg-[#292E38]" />
                      )}

                      <span className="truncate text-sm font-semibold text-white">
                        {homeTeam?.team?.abbreviation ?? 'TBD'}
                      </span>
                    </div>
                  </div>

                  {/* Venue - desktop */}
                  <p className="hidden min-w-0 truncate text-right text-xs text-gray-400 lg:block">
                    {venue}
                  </p>

                  {/* Venue - smaller screens */}
                  <p className="truncate text-[11px] text-gray-500 sm:col-span-2 lg:hidden">
                    {venue}
                  </p>
                </div>
              );
            })}
          </div>

          {games.length > 4 && (
            <button
              type="button"
              onClick={() => setShowAll((previous) => !previous)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 py-2.5 text-sm font-medium text-gray-400 transition hover:border-[#F97316]/40 hover:text-white"
            >
              {showAll ? (
                <>
                  Show less <ChevronUp size={16} />
                </>
              ) : (
                <>
                  Show all {games.length} games <ChevronDown size={16} />
                </>
              )}
            </button>
          )}
        </>
      )}
    </section>
  );
}

export default UpcomingGames;
