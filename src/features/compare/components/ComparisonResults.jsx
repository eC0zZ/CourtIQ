
const STATISTICS = [
  { label: 'Points per game', key: 'points', suffix: '' },
  { label: 'Rebounds per game', key: 'rebounds', suffix: '' },
  { label: 'Assists per game', key: 'assists', suffix: '' },
  { label: 'Steals per game', key: 'steals', suffix: '' },
  { label: 'Blocks per game', key: 'blocks', suffix: '' },
  { label: 'Field goal %', key: 'fieldGoalPct', suffix: '%' },
  { label: 'Three-point %', key: 'threePointPct', suffix: '%' },
  { label: 'Free throw %', key: 'freeThrowPct', suffix: '%' }
];

function formatValue(value, suffix) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) {
    return '--';
  }

  return `${Number(value).toFixed(1)}${suffix}`;
}

function ComparisonResults({ player1, player2 }) {
  return (
    <div className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-[#1B1F27]">
      <div className="border-b border-white/10 p-5">
        <h2 className="text-lg font-bold text-white">
          Statistics Comparison
        </h2>
        <p className="mt-1 text-sm text-gray-400">
          Season averages and shooting percentages.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-[#111318] text-sm text-gray-400">
            <tr>
              <th className="px-5 py-4">Statistic</th>
              <th className="px-5 py-4 text-center">
                {player1.name}
              </th>
              <th className="px-5 py-4 text-center">
                {player2.name}
              </th>
            </tr>
          </thead>

          <tbody>
            {STATISTICS.map((stat) => {
              const value1 = player1.stats?.[stat.key];
              const value2 = player2.stats?.[stat.key];

              const hasValue1 =
                value1 !== null && value1 !== undefined &&
                Number.isFinite(Number(value1));

              const hasValue2 =
                value2 !== null && value2 !== undefined &&
                Number.isFinite(Number(value2));

              const player1Wins =
                hasValue1 && hasValue2 && Number(value1) > Number(value2);

              const player2Wins =
                hasValue1 && hasValue2 && Number(value2) > Number(value1);

              return (
                <tr
                  key={stat.key}
                  className="border-t border-white/5"
                >
                  <td className="px-5 py-4 text-sm text-gray-300">
                    {stat.label}
                  </td>

                  <td
                    className={`px-5 py-4 text-center font-semibold ${
                      player1Wins
                        ? 'text-[#F97316]'
                        : 'text-white'
                    }`}
                  >
                    {formatValue(value1, stat.suffix)}
                  </td>

                  <td
                    className={`px-5 py-4 text-center font-semibold ${
                      player2Wins
                        ? 'text-[#F97316]'
                        : 'text-white'
                    }`}
                  >
                    {formatValue(value2, stat.suffix)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ComparisonResults;
