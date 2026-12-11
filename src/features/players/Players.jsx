
import { useMemo, useState } from 'react';

import { usePlayers } from '../../hooks/usePlayers';
import Loading from '../../components/common/Loading';
import ErrorMessage from '../../components/common/ErrorMessage';
import PlayerGrid from './components/PlayerGrid';

function Players() {
  const { data: players = [], isLoading, isError, error, refetch } =
    usePlayers();

  const [search, setSearch] = useState('');
  const [selectedTeam, setSelectedTeam] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  const teams = useMemo(() => {
    return [...new Set(players.map((player) => player.team))]
      .filter(Boolean)
      .sort();
  }, [players]);

  const filteredPlayers = useMemo(() => {
    let result = [...players];

    // Wyszukiwanie po nazwie zawodnika.
    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter((player) =>
        player.name.toLowerCase().includes(query)
      );
    }

    // Filtrowanie po drużynie.
    if (selectedTeam !== 'all') {
      result = result.filter(
        (player) => player.team === selectedTeam
      );
    }

    // Sortowanie.
    result.sort((a, b) => {
      if (sortBy === 'points') {
        return (b.stats.points ?? 0) - (a.stats.points ?? 0);
      }

      if (sortBy === 'rebounds') {
        return (b.stats.rebounds ?? 0) - (a.stats.rebounds ?? 0);
      }

      if (sortBy === 'assists') {
        return (b.stats.assists ?? 0) - (a.stats.assists ?? 0);
      }

      return a.name.localeCompare(b.name);
    });

    return result;
  }, [players, search, selectedTeam, sortBy]);

  if (isLoading) {
    return <Loading message="Loading NBA players..." />;
  }

  if (isError) {
    return (
      <ErrorMessage
        message={error?.message || 'Could not load players.'}
        onRetry={refetch}
      />
    );
  }

  return (
    <section>
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-white">
          NBA Players
        </h1>

        <p className="mt-1 text-sm text-gray-400">
          Browse and analyze NBA players.
        </p>
      </div>

      <div className="mb-6 grid gap-3 md:grid-cols-3">
        <input
          type="text"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search players..."
          className="rounded-lg border border-white/10 bg-[#1B1F27] px-4 py-3 text-sm text-white outline-none focus:border-[#F97316]"
        />

        <select
          value={selectedTeam}
          onChange={(event) => setSelectedTeam(event.target.value)}
          className="rounded-lg border border-white/10 bg-[#1B1F27] px-4 py-3 text-sm text-white outline-none focus:border-[#F97316]"
        >
          <option value="all">All teams</option>

          {teams.map((team) => (
            <option key={team} value={team}>
              {team}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
          className="rounded-lg border border-white/10 bg-[#1B1F27] px-4 py-3 text-sm text-white outline-none focus:border-[#F97316]"
        >
          <option value="name">Sort by name</option>
          <option value="points">Sort by points</option>
          <option value="rebounds">Sort by rebounds</option>
          <option value="assists">Sort by assists</option>
        </select>
      </div>

      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-gray-400">
          Showing {filteredPlayers.length} of {players.length} players
        </p>
      </div>

      {filteredPlayers.length > 0 ? (
        <PlayerGrid players={filteredPlayers} />
      ) : (
        <div className="rounded-xl border border-white/10 bg-[#1B1F27] p-10 text-center">
          <p className="text-gray-400">
            No players found.
          </p>
        </div>
      )}
    </section>
  );
}

export default Players;
