
import { useQuery } from '@tanstack/react-query';

import {
  getTeamRoster,
  getAllPlayerStats
} from '../services/api/espnApi';

import { mapPlayer } from '../services/mappers/playerMapper';
import { NBA_TEAM_IDS } from '../utils/constants';

// Pobiera skład wybranej drużyny i łączy go ze statystykami.
async function fetchTeamPlayers(teamId, statsMap) {
  const roster = await getTeamRoster(teamId);

  if (!Array.isArray(roster.athletes)) {
    throw new Error(`Invalid roster for team ${teamId}`);
  }

  return roster.athletes.map((athlete) =>
    mapPlayer(
      {
        ...athlete,
        team: roster.team
      },
      statsMap.get(String(athlete.id)) ?? null
    )
  );
}

// Pobiera składy wszystkich zespołów partiami.
async function fetchAllPlayers() {
  // Najpierw pobieramy statystyki całej ligi.
  const statsMap = await getAllPlayerStats();

  const players = [];
  const failedTeams = [];

  const batchSize = 5;

  for (let i = 0; i < NBA_TEAM_IDS.length; i += batchSize) {
    const batch = NBA_TEAM_IDS.slice(i, i + batchSize);

    const results = await Promise.allSettled(
      batch.map((teamId) =>
        fetchTeamPlayers(teamId, statsMap)
      )
    );

    results.forEach((result, index) => {
      if (result.status === 'fulfilled') {
        players.push(...result.value);
      } else {
        failedTeams.push(batch[index]);

        console.error(
          `Could not fetch roster for team ${batch[index]}:`,
          result.reason
        );
      }
    });
  }

  if (players.length === 0) {
    throw new Error('Could not fetch players from ESPN API.');
  }

  // Usuwamy ewentualne duplikaty po ID zawodnika.
  const uniquePlayers = Array.from(
    new Map(
      players
        .filter((player) => player?.id)
        .map((player) => [String(player.id), player])
    ).values()
  );

  if (failedTeams.length > 0) {
    console.warn('Teams with failed requests:', failedTeams);
  }

  return uniquePlayers;
}

export function usePlayers() {
  return useQuery({
    queryKey: ['players'],

    queryFn: fetchAllPlayers,

    staleTime: 1000 * 60 * 15,

    retry: 1
  });
}
