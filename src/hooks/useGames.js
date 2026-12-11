
import { useQuery } from '@tanstack/react-query';
import { getScoreboard } from '../services/api/espnApi';

export function useGames(date) {
  return useQuery({
    queryKey: ['games', date],

    queryFn: async () => {
      const data = await getScoreboard(date);

      return data.events ?? [];
    },

    staleTime: 1000 * 60 * 5
  });
}
