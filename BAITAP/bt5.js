const teamHistory = [
  {
    name: "Messi",
    position: "Forward",
    nationality: "Argentina",
    seasons: [
      { season: "2022-2023", matches: 30, goals: 20, assists: 12, yellowCards: 3 },
      { season: "2023-2024", matches: 34, goals: 25, assists: 15, yellowCards: 3 },
      { season: "2024-2025", matches: 30, goals: 19, assists: 14, yellowCards: 0 }
    ]
  },
  {
    name: "Ronaldo",
    position: "Forward",
    nationality: "Portugal",
    seasons: [
      { season: "2022-2023", matches: 32, goals: 28, assists: 5, yellowCards: 2 },
      { season: "2023-2024", matches: 36, goals: 30, assists: 8, yellowCards: 1 }
    ]
  }
];
function generatePlayerSeasonReport(playerName, teamHistory) {
  const player = teamHistory.find(p => p.name === playerName);

  if (!player) {
    return `Không tìm thấy cầu thủ ${playerName}`;
  }

  const seasons = player.seasons;

  const careerStats = seasons.reduce(
    (stats, s) => {
      stats.totalMatches += s.matches;
      stats.totalGoals += s.goals;
      stats.totalAssists += s.assists;
      stats.totalYellowCards += s.yellowCards;
      return stats;
    },
    { totalMatches: 0, totalGoals: 0, totalAssists: 0, totalYellowCards: 0 }
  );

  careerStats.averageGoalsPerMatch = (careerStats.totalGoals / careerStats.totalMatches).toFixed(2);
  careerStats.averageAssistsPerMatch = (careerStats.totalAssists / careerStats.totalMatches).toFixed(2);

  const bestSeason = seasons.reduce((best, s) => {
    if (
      s.goals > best.goals ||
      (s.goals === best.goals && s.assists > best.assists)
    ) {
      return s;
    }
    return best;
  });

  careerStats.bestSeason = {
    season: bestSeason.season,
    goals: bestSeason.goals,
    assists: bestSeason.assists
  };

  return {
    name: player.name,
    position: player.position,
    nationality: player.nationality,
    careerStats
  };
}

console.log(generatePlayerSeasonReport("Messi", teamHistory));
console.log(generatePlayerSeasonReport("Ronaldo", teamHistory));
console.log(generatePlayerSeasonReport("Neymar", teamHistory));
