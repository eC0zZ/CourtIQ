
function getStatistics(statsData) {
  const averages = statsData?.categories?.find(
    (category) => category.name === 'averages'
  );

  if (!averages) return [];

  const values = averages.statistics?.[0]?.stats ?? [];

  return averages.names.map((name, index) => ({
    name,
    abbreviation: averages.labels[index],
    value: values[index]
  }));
}

function findStat(statistics, name) {
  const stat = statistics.find((item) => item.name === name);

  if (!stat || stat.value === undefined || stat.value === null) {
    return null;
  }

  const value = Number(stat.value);

  return Number.isFinite(value)
    ? Math.round(value * 10) / 10
    : null;
}

export function mapPlayer(player, statsData = null) {
  if (!player) return null;

  const athlete = player.athlete ?? player;
  const statistics = getStatistics(statsData);

  return {
    id: athlete.id ?? null,
    name:
      athlete.displayName ??
      athlete.fullName ??
      athlete.name ??
      'Unknown Player',

    firstName: athlete.firstName ?? '',
    lastName: athlete.lastName ?? '',

    team:
      athlete.team?.displayName ??
      athlete.team?.name ??
      'Unknown Team',

    teamId: athlete.team?.id ?? null,

    position:
      athlete.position?.abbreviation ??
      athlete.position?.name ??
      'N/A',

    number: athlete.jersey ?? 'N/A',

    image:
      athlete.headshot?.href ??
      athlete.headshot ??
      null,

    height: athlete.displayHeight ?? null,
    weight: athlete.displayWeight ?? null,
    age: athlete.age ?? null,

    stats: {
      points: findStat(statistics, 'avgPoints'),
      rebounds: findStat(statistics, 'avgRebounds'),
      assists: findStat(statistics, 'avgAssists'),
      steals: findStat(statistics, 'avgSteals'),
      blocks: findStat(statistics, 'avgBlocks'),

      fieldGoalPct: findStat(statistics, 'fieldGoalPct'),
      threePointPct: findStat(
        statistics,
        'threePointFieldGoalPct'
      ),
      freeThrowPct: findStat(statistics, 'freeThrowPct')
    }
  };
}

export function mapPlayers(players) {
  if (!Array.isArray(players)) return [];

  return players
    .map((player) => mapPlayer(player))
    .filter(Boolean);
}

export function mapPlayerGameLog(gameLog) {
  const events = gameLog?.events ?? {};
  const seasonTypes = gameLog?.seasonTypes ?? [];

  const games = [];

  seasonTypes.forEach((season) => {
    season.categories?.forEach((category) => {
      category.events?.forEach((gameStats) => {
        const match = events[gameStats.eventId];

        if (!match) return;

        const values = gameStats.stats ?? [];

        const stats = {};

        gameLog.names.forEach((name, index) => {
          stats[name] = values[index] ?? null;
        });

        const [fgMade, fgAttempted] =
          (stats['fieldGoalsMade-fieldGoalsAttempted'] ?? '0-0')
            .split('-')
            .map(Number);

        const [threeMade, threeAttempted] =
          (stats['threePointFieldGoalsMade-threePointFieldGoalsAttempted'] ?? '0-0')
            .split('-')
            .map(Number);

        const [ftMade, ftAttempted] =
          (stats['freeThrowsMade-freeThrowsAttempted'] ?? '0-0')
            .split('-')
            .map(Number);

        games.push({
          id: match.id,
          date: match.gameDate,
          opponent: match.opponent?.displayName ?? 'Unknown',
          opponentAbbreviation: match.opponent?.abbreviation ?? '',
          atVs: match.atVs,
          score: match.score,
          result: match.gameResult,

          stats: {
            minutes: Number(stats.minutes) || 0,

            points: Number(stats.points) || 0,
            rebounds: Number(stats.totalRebounds) || 0,
            assists: Number(stats.assists) || 0,
            blocks: Number(stats.blocks) || 0,
            steals: Number(stats.steals) || 0,

            fieldGoalsMade: fgMade,
            fieldGoalsAttempted: fgAttempted,
            fieldGoalPct: Number(stats.fieldGoalPct) || 0,

            threePointersMade: threeMade,
            threePointersAttempted: threeAttempted,
            threePointPct: Number(stats.threePointPct) || 0,

            freeThrowsMade: ftMade,
            freeThrowsAttempted: ftAttempted,
            freeThrowPct: Number(stats.freeThrowPct) || 0,

            fouls: Number(stats.fouls) || 0,
            turnovers: Number(stats.turnovers) || 0
          }
        });
      });
    });
  });

  // Sortowanie od najnowszego meczu
  return games.sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );
}
