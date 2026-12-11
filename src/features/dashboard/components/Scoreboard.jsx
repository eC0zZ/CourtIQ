
import { useGames } from '../../../hooks/useGames';
import Loading from '../../../components/common/Loading';
import ErrorMessage from '../../../components/common/ErrorMessage';

function Scoreboard() {
  const {
    data: games = [],
    isLoading,
    isError,
    error,
    refetch
  } = useGames();

  return (
    <section className="h-full min-w-0 rounded-xl border border-white/10 bg-[#1B1F27] p-5">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-lg font-bold text-white">Today's Games</h2>
          <p className="mt-1 text-xs text-gray-400">
            NBA games scheduled for today.
          </p>
        </div>

        <span className="shrink-0 rounded-md bg-[#111318] px-3 py-1.5 text-xs font-semibold text-[#F97316]">
          TODAY
        </span>
      </div>

      {isLoading ? (
        <Loading message="Loading today's games..." />
      ) : isError ? (
        <ErrorMessage
          message={error?.message || 'Could not load games.'}
          onRetry={refetch}
        />
      ) : games.length === 0 ? (
        <p className="rounded-lg bg-[#111318] p-6 text-center text-sm text-gray-400">
          No games scheduled for today.
        </p>
      ) : (
        <div className="max-h-[390px] space-y-2 overflow-y-auto pr-2">
          {games.map((game) => {
            const competition = game.competitions?.[0];
            const competitors = competition?.competitors ?? [];

            const homeTeam = competitors.find(
              (team) => team.homeAway === 'home'
            );

            const awayTeam = competitors.find(
              (team) => team.homeAway === 'away'
            );

            const status = game.status?.type?.shortDetail ?? 'Scheduled';
            const isCompleted = game.status?.type?.completed;
            const isLive = game.status?.type?.state === 'in';

            const teams = [awayTeam, homeTeam];

            return (
              <div
                key={game.id}
                className="rounded-lg border border-white/5 bg-[#111318] px-3 py-3 transition hover:border-white/10"
              >
                <div className="mb-2 flex min-w-0 items-center justify-between gap-3">
                  <span className="min-w-0 truncate text-[11px] text-gray-400">
                    {competition?.venue?.fullName ?? 'NBA'}
                  </span>

                  <span
                    className={`shrink-0 text-[11px] font-semibold ${
                      isLive
                        ? 'text-green-400'
                        : isCompleted
                          ? 'text-gray-500'
                          : 'text-[#F97316]'
                    }`}
                  >
                    {status}
                  </span>
                </div>

                <div className="space-y-2">
                  {teams.map((competitor) => {
                    const team = competitor?.team;

                    return (
                      <div
                        key={team?.id ?? competitor?.homeAway}
                        className="flex min-w-0 items-center gap-3"
                      >
                        {team?.logo ? (
                          <img
                            src={team.logo}
                            alt=""
                            className="h-7 w-7 shrink-0 object-contain"
                          />
                        ) : (
                          <div className="h-7 w-7 shrink-0 rounded-full bg-[#292E38]" />
                        )}

                        <span className="min-w-0 flex-1 truncate text-sm font-medium text-white">
                          {team?.displayName ?? 'Unknown team'}
                        </span>

                        <span className="shrink-0 text-sm font-bold tabular-nums text-white">
                          {competitor?.score ?? '-'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default Scoreboard;
