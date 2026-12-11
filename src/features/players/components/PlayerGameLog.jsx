
function PlayerGameLog({ games = [] }) {
  function formatDate(date) {
    return new Date(date).toLocaleDateString('pl-PL', {
      day: '2-digit',
      month: 'short'
    });
  }

  if (games.length === 0) {
    return (
      <div className="rounded-xl border border-[#292E38] bg-[#1B1F27] p-6 text-center text-gray-400">
        No game history available.
      </div>
    );
  }

  return (
    <div className="w-full min-w-0 max-w-full overflow-hidden rounded-xl border border-[#292E38] bg-[#1B1F27]">
      <div className="border-b border-[#292E38] p-4 sm:p-5">
        <h2 className="text-lg font-semibold text-white">
          Game Log
        </h2>

        <p className="mt-1 text-sm text-gray-400">
          Recent games and individual performance
        </p>
      </div>

      <div className="w-full max-w-full overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-[#222731] text-xs uppercase text-gray-400">
            <tr>
              <th className="whitespace-nowrap px-3 py-3">Date</th>
              <th className="whitespace-nowrap px-3 py-3">Opponent</th>
              <th className="whitespace-nowrap px-3 py-3">Result</th>
              <th className="whitespace-nowrap px-3 py-3">MIN</th>
              <th className="whitespace-nowrap px-3 py-3">PTS</th>
              <th className="whitespace-nowrap px-3 py-3">REB</th>
              <th className="whitespace-nowrap px-3 py-3">AST</th>
              <th className="whitespace-nowrap px-3 py-3">FG%</th>
            </tr>
          </thead>

          <tbody>
            {games.map((game) => (
              <tr
                key={game.id}
                className="border-t border-[#292E38] text-gray-300 transition hover:bg-[#222731]"
              >
                <td className="whitespace-nowrap px-3 py-3">
                  {formatDate(game.date)}
                </td>

                <td className="whitespace-nowrap px-3 py-3 font-medium text-white">
                  {game.atVs} {game.opponentAbbreviation}
                </td>

                <td className="whitespace-nowrap px-3 py-3">
                  <span
                    className={
                      game.result === 'W'
                        ? 'font-semibold text-green-400'
                        : 'font-semibold text-red-400'
                    }
                  >
                    {game.result}
                  </span>

                  <span className="ml-2 text-gray-400">
                    {game.score}
                  </span>
                </td>

                <td className="whitespace-nowrap px-3 py-3">
                  {game.stats.minutes}
                </td>

                <td className="whitespace-nowrap px-3 py-3 font-semibold text-white">
                  {game.stats.points}
                </td>

                <td className="whitespace-nowrap px-3 py-3">
                  {game.stats.rebounds}
                </td>

                <td className="whitespace-nowrap px-3 py-3">
                  {game.stats.assists}
                </td>

                <td className="whitespace-nowrap px-3 py-3">
                  {game.stats.fieldGoalPct}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="border-t border-[#292E38] px-4 py-3 text-xs text-gray-500 sm:px-5">
        Showing {games.length} games
      </div>
    </div>
  );
}

export default PlayerGameLog;
