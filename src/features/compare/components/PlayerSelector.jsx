
import { useMemo, useState } from 'react';
import { Search, X, Check } from 'lucide-react';

function PlayerSelector({
  players,
  selectedPlayerId,
  onSelect,
  label,
  excludePlayerId
}) {
  const [search, setSearch] = useState('');

  const selectedPlayer = players.find(
    (player) => String(player.id) === String(selectedPlayerId)
  );

  const filteredPlayers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return players
      .filter((player) => {
        // Nie pozwalamy wybrać tego samego zawodnika dwa razy.
        if (String(player.id) === String(excludePlayerId)) {
          return false;
        }

        if (!query) return false;

        return (
          player.name.toLowerCase().includes(query) ||
          player.team.toLowerCase().includes(query)
        );
      })
      .slice(0, 8);
  }, [players, search, excludePlayerId]);

  function handleSelect(player) {
    onSelect(String(player.id));
    setSearch('');
  }

  function handleClear() {
    onSelect('');
    setSearch('');
  }

  return (
    <div className="rounded-xl border border-white/10 bg-[#1B1F27] p-5">
      <label className="mb-3 block text-sm font-medium text-gray-400">
        {label}
      </label>

      {selectedPlayer ? (
        <div className="flex items-center gap-3 rounded-lg border border-[#F97316]/30 bg-[#111318] p-3">
          {selectedPlayer.image && (
            <img
              src={selectedPlayer.image}
              alt={selectedPlayer.name}
              className="h-12 w-12 rounded-full bg-[#292E38] object-cover"
            />
          )}

          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold text-white">
              {selectedPlayer.name}
            </p>

            <p className="truncate text-sm text-gray-400">
              {selectedPlayer.team}
            </p>
          </div>

          <button
            type="button"
            onClick={handleClear}
            className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
            aria-label="Remove selected player"
          >
            <X size={18} />
          </button>
        </div>
      ) : (
        <div className="relative">
          <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#111318] px-4 py-3 transition focus-within:border-[#F97316]">
            <Search size={18} className="shrink-0 text-gray-400" />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search players or teams..."
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="text-gray-400 hover:text-white"
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {search.trim() && (
            <div className="absolute left-0 right-0 top-full z-20 mt-2 max-h-80 overflow-y-auto rounded-lg border border-white/10 bg-[#1B1F27] p-2 shadow-xl">
              {filteredPlayers.length > 0 ? (
                filteredPlayers.map((player) => (
                  <button
                    key={player.id}
                    type="button"
                    onClick={() => handleSelect(player)}
                    className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition hover:bg-white/5"
                  >
                    {player.image ? (
                      <img
                        src={player.image}
                        alt={player.name}
                        className="h-10 w-10 rounded-full bg-[#292E38] object-cover"
                      />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#292E38] text-sm font-bold text-gray-400">
                        {player.name.charAt(0)}
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-white">
                        {player.name}
                      </p>

                      <p className="truncate text-xs text-gray-400">
                        {player.team}
                      </p>
                    </div>

                    <Check size={16} className="text-[#F97316]" />
                  </button>
                ))
              ) : (
                <p className="p-4 text-center text-sm text-gray-400">
                  No players found.
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default PlayerSelector;
