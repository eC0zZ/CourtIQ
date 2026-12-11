
import { useQuery } from '@tanstack/react-query';

import {
  getPlayerFromRoster,
  getPlayerStats
} from '../services/api/espnApi';

import { mapPlayer } from '../services/mappers/playerMapper';

import { getPlayerGameLog } from '../services/api/espnApi';
import { mapPlayerGameLog } from '../services/mappers/playerMapper';

export function usePlayer(playerId, teamId) {
  return useQuery({
    queryKey: ['player', playerId, teamId],

    queryFn: async () => {
      const [player, stats] = await Promise.all([
        getPlayerFromRoster(teamId, playerId),
        getPlayerStats(playerId)
      ]);

      return mapPlayer(player, stats);
    },

    enabled: Boolean(playerId && teamId),

    staleTime: 1000 * 60 * 10,

    retry: 1
  });
}

export function usePlayerGameLog(playerId) {
  return useQuery({
    queryKey: ['playerGameLog', playerId],
    queryFn: async () => {
      const data = await getPlayerGameLog(playerId);
      return mapPlayerGameLog(data);
    },
    enabled: Boolean(playerId),
    staleTime: 1000 * 60 * 10,
    retry: 1
  });
}
