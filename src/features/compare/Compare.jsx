
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { usePlayers } from '../../hooks/usePlayers';
import { usePlayer } from '../../hooks/usePlayer';

import Loading from '../../components/common/Loading';
import ErrorMessage from '../../components/common/ErrorMessage';

import PlayerSelector from './components/PlayerSelector';
import ComparisonResults from './components/ComparisonResults';
import ComparisonChart from '../../components/charts/ComparisonChart';
import ComparisonHistory from './components/ComparisonHistory';

import { saveComparison } from '../../services/supabase';

function Compare() {
  const location = useLocation();
  const initialComparison = location.state?.comparison;

  const {
    data: players = [],
    isLoading,
    isError,
    refetch
  } = usePlayers();

  const [player1Id, setPlayer1Id] = useState(() =>
    initialComparison ? String(initialComparison.player1_id) : ''
  );

  const [player2Id, setPlayer2Id] = useState(() =>
    initialComparison ? String(initialComparison.player2_id) : ''
  );

  const player1 = players.find(
    (player) => String(player.id) === String(player1Id)
  );

  const player2 = players.find(
    (player) => String(player.id) === String(player2Id)
  );

  const {
    data: player1Details,
    isLoading: isPlayer1Loading,
    isError: isPlayer1Error
  } = usePlayer(player1Id, player1?.teamId);

  const {
    data: player2Details,
    isLoading: isPlayer2Loading,
    isError: isPlayer2Error
  } = usePlayer(player2Id, player2?.teamId);

  const queryClient = useQueryClient();

  const saveMutation = useMutation({
    mutationFn: () => saveComparison(player1Details, player2Details),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['comparisons']
      });
    }
  });

  const handleLoadComparison = (comparison) => {
    setPlayer1Id(String(comparison.player1_id));
    setPlayer2Id(String(comparison.player2_id));
    saveMutation.reset();
  };

  if (isLoading) {
    return <Loading message="Loading players..." />;
  }

  if (isError) {
    return (
      <ErrorMessage
        message="Could not load players."
        onRetry={refetch}
      />
    );
  }

  const isComparing = Boolean(player1Id && player2Id);
  const isDetailsLoading = isPlayer1Loading || isPlayer2Loading;

  const canSave =
    Boolean(player1Details && player2Details) &&
    !isDetailsLoading &&
    !isPlayer1Error &&
    !isPlayer2Error &&
    !saveMutation.isPending;

  return (
    <section>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">
          Player Comparison
        </h1>
        <p className="mt-2 text-gray-400">
          Compare NBA players and analyze their performance.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <PlayerSelector
          players={players}
          selectedPlayerId={player1Id}
          onSelect={(id) => {
            setPlayer1Id(id);
            saveMutation.reset();
          }}
          label="First Player"
          excludePlayerId={player2Id}
        />

        <PlayerSelector
          players={players}
          selectedPlayerId={player2Id}
          onSelect={(id) => {
            setPlayer2Id(id);
            saveMutation.reset();
          }}
          label="Second Player"
          excludePlayerId={player1Id}
        />
      </div>

      {!isComparing && (
        <div className="mt-8 rounded-xl border border-dashed border-white/10 p-10 text-center">
          <p className="text-gray-400">
            Select two players to compare their statistics.
          </p>
        </div>
      )}

      {isComparing && isDetailsLoading && (
        <div className="mt-8">
          <Loading message="Loading player statistics..." />
        </div>
      )}

      {isComparing && !isDetailsLoading && (
        <>
          {isPlayer1Error || isPlayer2Error ? (
            <div className="mt-8">
              <ErrorMessage message="Could not load player statistics." />
            </div>
          ) : player1Details && player2Details ? (
            <>
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {[player1Details, player2Details].map((player) => (
                  <div
                    key={player.id}
                    className="rounded-xl border border-white/10 bg-[#1B1F27] p-5"
                  >
                    <div className="flex items-center gap-4">
                      {player.image && (
                        <img
                          src={player.image}
                          alt={player.name}
                          className="h-16 w-16 rounded-full bg-[#292E38] object-cover"
                        />
                      )}

                      <div>
                        <h2 className="font-bold text-white">
                          {player.name}
                        </h2>
                        <p className="text-sm text-gray-400">
                          {player.team}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-3">
                      {[
                        ['PPG', player.stats?.points],
                        ['RPG', player.stats?.rebounds],
                        ['APG', player.stats?.assists]
                      ].map(([label, value]) => (
                        <div key={label}>
                          <p className="text-xs text-gray-400">{label}</p>
                          <p className="text-xl font-bold text-[#F97316]">
                            {value ?? '--'}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <ComparisonChart
                player1={player1Details}
                player2={player2Details}
              />

              <ComparisonResults
                player1={player1Details}
                player2={player2Details}
              />

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => saveMutation.mutate()}
                  disabled={!canSave}
                  className="rounded-lg bg-[#F97316] px-5 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saveMutation.isPending
                    ? 'Saving...'
                    : 'Save Comparison'}
                </button>

                {saveMutation.isSuccess && (
                  <p className="mt-3 text-sm text-green-400">
                    Comparison saved successfully!
                  </p>
                )}

                {saveMutation.isError && (
                  <div className="mt-3 rounded-lg border border-red-500/20 bg-red-500/10 p-3">
                    <p className="text-sm font-semibold text-red-400">
                      Could not save comparison.
                    </p>
                    <p className="mt-1 break-words text-xs text-red-300">
                      {saveMutation.error?.message || 'Unknown Supabase error.'}
                    </p>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="mt-8 text-center text-gray-400">
              Could not load both players.
            </div>
          )}
        </>
      )}

      <ComparisonHistory onSelect={handleLoadComparison} />
    </section>
  );
}

export default Compare;
