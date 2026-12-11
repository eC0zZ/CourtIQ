
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';

function PointsChart({ games = [] }) {
  const chartData = [...games]
    .reverse()
    .map((game) => ({
      date: new Date(game.date).toLocaleDateString('pl-PL', {
        day: '2-digit',
        month: 'short'
      }),
      points: game.stats.points,
      opponent: game.opponentAbbreviation
    }));

  if (games.length === 0) return null;

  const chartMinWidth = Math.max(600, chartData.length * 55);

  return (
    <div className="min-w-0 max-w-full overflow-hidden rounded-xl border border-[#292E38] bg-[#1B1F27] p-4 sm:p-5">
      <h2 className="mb-1 text-lg font-semibold text-white">
        Points per Game
      </h2>

      <p className="mb-5 text-sm text-gray-400">
        Scoring performance over recent games
      </p>

      <div className="max-w-full overflow-x-auto">
        <div
          className="h-[320px]"
          style={{ minWidth: `${chartMinWidth}px` }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 10, right: 20, left: -15, bottom: 10 }}
            >
              <CartesianGrid
                stroke="#343A46"
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="date"
                stroke="#9CA3AF"
                tick={{ fontSize: 11 }}
                interval={0}
                angle={-30}
                textAnchor="end"
                height={55}
              />

              <YAxis
                stroke="#9CA3AF"
                tick={{ fontSize: 11 }}
                width={40}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: '#1B1F27',
                  border: '1px solid #343A46',
                  borderRadius: '8px',
                  color: '#E5E7EB'
                }}
                formatter={(value) => [`${value} PTS`, 'Points']}
                labelFormatter={(label) => `Date: ${label}`}
              />

              <Line
                type="monotone"
                dataKey="points"
                stroke="#F97316"
                strokeWidth={3}
                dot={{ fill: '#F97316', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default PointsChart;
