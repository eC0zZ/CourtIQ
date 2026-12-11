
const ESPN_BASE_URL =
  'https://site.api.espn.com/apis/site/v2/sports/basketball/nba';

const ESPN_PLAYER_URL =
  'https://site.web.api.espn.com/apis/common/v3/sports/basketball/nba';

/**
 * Uniwersalna funkcja do wykonywania zapytań GET do ESPN.
 */
async function fetchFromESPN(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `ESPN API error: ${response.status} ${response.statusText}`
    );
  }

  return response.json();
}

/**
 * Pobiera wyniki i terminarz meczów NBA.
 * date – opcjonalna data w formacie YYYYMMDD.
 */
export async function getScoreboard(date) {
  let url = `${ESPN_BASE_URL}/scoreboard`;

  if (date) {
    url += `?dates=${encodeURIComponent(date)}`;
  }

  return fetchFromESPN(url);
}

/**
 * Pobiera listę drużyn NBA.
 */

export async function getTeams() {
  const data = await getScoreboard();

  const competitors =
    data.events?.flatMap((event) =>
      event.competitions?.flatMap((competition) =>
        competition.competitors ?? []
      ) ?? []
    ) ?? [];

  const uniqueTeams = new Map();

  competitors.forEach((competitor) => {
    const team = competitor.team;

    if (team?.id) {
      uniqueTeams.set(team.id, team);
    }
  });

  return Array.from(uniqueTeams.values());
}


/**
 * Pobiera skład wybranej drużyny.
 * teamId – identyfikator lub skrót drużyny, np. "lal".
 */
export async function getTeamRoster(teamId) {
  const url =
    `${ESPN_BASE_URL}/teams/${encodeURIComponent(teamId)}/roster`;

  return fetchFromESPN(url);
}

/**
 * Pobiera podstawowe informacje o zawodniku.
 * playerId – identyfikator zawodnika ESPN.
 */
export async function getPlayerOverview(playerId) {
  const url =
    `${ESPN_PLAYER_URL}/athletes/${encodeURIComponent(playerId)}/overview`;

  return fetchFromESPN(url);
}

/**
 * Pobiera statystyki sezonowe zawodnika.
 */
export async function getPlayerStats(playerId) {
  const url =
    `${ESPN_PLAYER_URL}/athletes/${encodeURIComponent(playerId)}/stats`;

  return fetchFromESPN(url);
}

/**
 * Pobiera historię meczów zawodnika.
 */
export async function getPlayerGameLog(playerId) {
  const url =
    `${ESPN_PLAYER_URL}/athletes/${encodeURIComponent(playerId)}/gamelog`;

  return fetchFromESPN(url);
}


export async function getPlayerFromRoster(teamId, playerId) {
  const roster = await getTeamRoster(teamId);

  const athlete = roster.athletes?.find(
    (player) => String(player.id) === String(playerId)
  );

  if (!athlete) {
    throw new Error('Player not found in team roster');
  }

  return {
    ...athlete,
    team: roster.team
  };
}


/**
 * Pobiera liderów NBA w wybranej kategorii statystycznej.
 * stat – points, rebounds lub assists.
 * limit – liczba zawodników w rankingu.
 */
export async function getLeagueLeaders(stat, limit = 5) {
  const configurations = {
    points: {
      category: 'offensive',
      sort: 'offensive.avgPoints:desc',
      statCategory: 'offensive',
      statName: 'avgPoints'
    },

    rebounds: {
      category: 'general',
      sort: 'general.avgRebounds:desc',
      statCategory: 'general',
      statName: 'avgRebounds'
    },

    assists: {
      category: 'offensive',
      sort: 'offensive.avgAssists:desc',
      statCategory: 'offensive',
      statName: 'avgAssists'
    }
  };

  const config = configurations[stat];

  if (!config) {
    throw new Error('Invalid league leaders category.');
  }

  const params = new URLSearchParams({
    category: config.category,
    limit: String(limit),
    page: '1',
    sort: config.sort
  });

  const url =
    `${ESPN_PLAYER_URL}/statistics/byathlete?${params.toString()}`;

  const data = await fetchFromESPN(url);

  const categoryDefinition = data.categories?.find(
    (category) => category.name === config.statCategory
  );

  const statIndex = categoryDefinition?.names?.indexOf(
    config.statName
  ) ?? -1;

  if (statIndex === -1) {
    throw new Error('Could not find the requested statistic.');
  }

  return (data.athletes ?? [])
    .map((entry) => {
      const athlete = entry.athlete;

      const categoryData = entry.categories?.find(
        (category) => category.name === config.statCategory
      );

      const value = categoryData?.values?.[statIndex];

      const team = athlete?.teams?.[0];

      return {
        id: athlete?.id,
        name: athlete?.displayName,
        team: athlete?.teamName ?? team?.displayName ?? 'Unknown team',
        teamId: team?.id,
        teamAbbreviation: athlete?.teamShortName ?? team?.abbreviation,
        position: athlete?.position?.abbreviation,
        image: athlete?.headshot?.href,
        value: Number(value)
      };
    })
    .filter((player) => player.id && Number.isFinite(player.value));
}

/**
 * Pobiera statystyki sezonowe wszystkich zawodników NBA.
 * Dane pobierane są stronami, aby uniknąć limitu wyników API.
 */
export async function getAllPlayerStats() {
  const limit = 100;

  async function fetchStatsPage(page) {
    const params = new URLSearchParams({
      category: 'offensive',
      limit: String(limit),
      page: String(page),
      sort: 'offensive.avgPoints:desc'
    });

    const url =
      `${ESPN_PLAYER_URL}/statistics/byathlete?${params.toString()}`;

    return fetchFromESPN(url);
  }

  const firstPage = await fetchStatsPage(1);

  const allEntries = [...(firstPage.athletes ?? [])];

  const totalPages = Number(firstPage.pagination?.pages ?? 1);

  for (let page = 2; page <= totalPages; page++) {
    const data = await fetchStatsPage(page);
    allEntries.push(...(data.athletes ?? []));
  }

  const definitions = firstPage.categories ?? [];

  const statsMap = new Map();

  allEntries.forEach((entry) => {
    const athleteId = entry.athlete?.id;

    if (!athleteId) return;

    const names = [];
    const labels = [];
    const values = [];

    (entry.categories ?? []).forEach((category) => {
      const definition = definitions.find(
        (item) => item.name === category.name
      );

      if (!definition) return;

      definition.names.forEach((name, index) => {
        names.push(name);
        labels.push(definition.labels?.[index] ?? name);
        values.push(category.values?.[index] ?? null);
      });
    });

    statsMap.set(String(athleteId), {
      categories: [
        {
          name: 'averages',
          names,
          labels,
          statistics: [
            {
              stats: values
            }
          ]
        }
      ]
    });
  });

  return statsMap;
}
