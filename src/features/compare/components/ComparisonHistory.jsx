
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Clock, Trash2, GitCompareArrows } from 'lucide-react';

import {
  getComparisons,
  deleteComparison
} from '../../../services/supabase';

function ComparisonHistory({ onSelect }) {
  const queryClient = useQueryClient();

  const {
    data: comparisons = [],
    isLoading,
    isError,
    error
  } = useQuery({
    queryKey: ['comparisons'],
    queryFn: getComparisons
  });

  const deleteMutation = useMutation({
    mutationFn: deleteComparison,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['comparisons']
      });
    }
  });

  if (isLoading) {
    return (
      <p className="mt-8 text-gray-400">
        Loading comparison history...
      </p>
    );
  }

  if (isError) {
    return (
      <p className="mt-8 text-sm text-red-400">
        Could not load comparison history: {error?.message}
      </p>
    );
  }

  return (
    <section className="mt-10">
      <div className="mb-5">
        <div className="flex items-center gap-2">
          <Clock size={19} className="text-[#F97316]" />
          <h2 className="text-xl font-bold text-white">
            Comparison History
          </h2>
        </div>
        <p className="mt-1 text-sm text-gray-400">
          Click a comparison to load it again.
        </p>
      </div>

      {comparisons.length === 0 ? (
        <div className="rounded-xl border border-dashed border-white/10 p-8 text-center">
          <GitCompareArrows
            size={24}
            className="mx-auto mb-2 text-gray-500"
          />
          <p className="text-gray-400">
            No saved comparisons yet.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {comparisons.map((comparison) => (
            <div
              key={comparison.id}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#1B1F27] p-3 transition hover:border-[#F97316]/40"
            >
              <button
                type="button"
                onClick={() => onSelect?.(comparison)}
                className="min-w-0 flex-1 text-left"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="grid min-w-0 flex-1 gap-3 sm:grid-cols-2">
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-white">
                        {comparison.player1_name}
                      </p>
                      <p className="truncate text-xs text-gray-500">
                        {comparison.player1_team}
                      </p>
                      <p className="mt-1 text-xs text-gray-300">
                        PPG: {comparison.player1_stats?.points ?? '--'}
                        {' · '}
                        RPG: {comparison.player1_stats?.rebounds ?? '--'}
                        {' · '}
                        APG: {comparison.player1_stats?.assists ?? '--'}
                      </p>
                    </div>

                    <div className="min-w-0">
                      <p className="truncate font-semibold text-white">
                        {comparison.player2_name}
                      </p>
                      <p className="truncate text-xs text-gray-500">
                        {comparison.player2_team}
                      </p>
                      <p className="mt-1 text-xs text-gray-300">
                        PPG: {comparison.player2_stats?.points ?? '--'}
                        {' · '}
                        RPG: {comparison.player2_stats?.rebounds ?? '--'}
                        {' · '}
                        APG: {comparison.player2_stats?.assists ?? '--'}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 text-xs text-gray-500">
                    {new Date(comparison.created_at).toLocaleDateString('en-GB')}
                    <span className="text-[#F97316]">Open →</span>
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => deleteMutation.mutate(comparison.id)}
                disabled={deleteMutation.isPending}
                title="Delete comparison"
                className="shrink-0 rounded-lg p-2 text-gray-500 transition hover:bg-red-500/10 hover:text-red-400 disabled:opacity-50"
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))}
        </div>
      )}

      {deleteMutation.isError && (
        <p className="mt-3 text-sm text-red-400">
          Could not delete comparison: {deleteMutation.error?.message}
        </p>
      )}
    </section>
  );
}

export default ComparisonHistory;
