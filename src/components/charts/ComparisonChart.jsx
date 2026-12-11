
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

function ComparisonChart({ player1, player2 }) {
  const data = [
    {
      statistic: 'PPG',
      player1: player1.stats?.points ?? null,
      player2: player2.stats?.points ?? null
    },
    {
      statistic: 'RPG',
      player1: player1.stats?.rebounds ?? null,
      player2: player2.stats?.rebounds ?? null
    },
    {
      statistic: 'APG',
      player1: player1.stats?.assists ?? null,
      player2: player2.stats?.assists ?? null
    }
  ];

  return (
    <div className="mt-8 rounded-xl border border-white/10 bg-[#1B1F27] p-5">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-white">
          Performance Comparison
        </h2>

        <p className="mt-1 text-sm text-gray-400">
          Points, rebounds and assists per game.
        </p>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#343A46"
              vertical={false}
            />

            <XAxis
              dataKey="statistic"
              stroke="#9CA3AF"
              tick={{ fill: '#9CA3AF' }}
            />

            <YAxis
              stroke="#9CA3AF"
              tick={{ fill: '#9CA3AF' }}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: '#111318',
                border: '1px solid #343A46',
                borderRadius: '8px',
                color: '#E5E7EB'
              }}
              formatter={(value, name) => [
                value ?? '--',
                name === 'player1' ? player1.name : player2.name
              ]}
            />

            <Legend
              formatter={(value) =>
                value === 'player1' ? player1.name : player2.name
              }
            />

            <Bar
              dataKey="player1"
              name="player1"
              fill="#F97316"
              radius={[5, 5, 0, 0]}
            />

            <Bar
              dataKey="player2"
              name="player2"
              fill="#64748B"
              radius={[5, 5, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ComparisonChart;
