
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

function StatsChart({ games = [] }) {
  const chartData = [...games]
    .reverse()
    .map((game) => ({
      date: new Date(game.date).toLocaleDateString('pl-PL', {
        day: '2-digit',
        month: 'short'
      }),
      PTS: game.stats.points,
      REB: game.stats.rebounds,
      AST: game.stats.assists
    }));

  if (games.length === 0) return null;

  const chartMinWidth = Math.max(600, chartData.length * 55);

  return (
    <div className="min-w-0 max-w-full overflow-hidden rounded-xl border border-[#292E38] bg-[#1B1F27] p-4 sm:p-5">
      <h2 className="mb-1 text-lg font-semibold text-white">
        Performance Breakdown
      </h2>

      <p className="mb-5 text-sm text-gray-400">
        Points, rebounds and assists per game
      </p>

      <div className="max-w-full overflow-x-auto">
        <div
          className="h-[320px]"
          style={{ minWidth: `${chartMinWidth}px` }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 15, left: -15, bottom: 10 }}
              barCategoryGap="20%"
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
              />

              <Legend
                wrapperStyle={{
                  fontSize: '12px',
                  paddingTop: '10px'
                }}
              />

              <Bar
                dataKey="PTS"
                fill="#F97316"
                radius={[4, 4, 0, 0]}
                maxBarSize={28}
              />

              <Bar
                dataKey="REB"
                fill="#3B82F6"
                radius={[4, 4, 0, 0]}
                maxBarSize={28}
              />

              <Bar
                dataKey="AST"
                fill="#22C55E"
                radius={[4, 4, 0, 0]}
                maxBarSize={28}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default StatsChart;
