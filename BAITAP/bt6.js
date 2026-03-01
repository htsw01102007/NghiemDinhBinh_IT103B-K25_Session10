const players = [
  { name: "Messi", matches: 34, goals: 25, assists: 15, yellowCards: 2 },
  { name: "Ronaldo", matches: 38, goals: 30, assists: 10, yellowCards: 8 },
  { name: "Neymar", matches: 32, goals: 18, assists: 20, yellowCards: 5 },
  { name: "Kante", matches: 20, goals: 2, assists: 5, yellowCards: 3 }
];
function generateRankingReport(minMatches, players) {

  const filtered = players.filter(p => p.matches >= minMatches);

  if (filtered.length === 0) {
    console.log("Không có cầu thủ nào đủ số trận để xếp hạng.");
    return [];
  }

  const ranked = filtered.map((p, index) => {
    const performanceScore = ((p.goals + p.assists) / p.matches).toFixed(2);
    const efficiencyScore = (
      performanceScore - (p.yellowCards / p.matches) * 10
    ).toFixed(2);

    return {
      ...p,
      performanceScore: parseFloat(performanceScore),
      efficiencyScore: parseFloat(efficiencyScore),
      originalIndex: index 
    };
  });

  ranked.sort((a, b) => {
    if (b.efficiencyScore !== a.efficiencyScore) {
      return b.efficiencyScore - a.efficiencyScore;
    }
    if (b.performanceScore !== a.performanceScore) {
      return b.performanceScore - a.performanceScore;
    }
    if (b.goals !== a.goals) {
      return b.goals - a.goals;
    }
    return a.originalIndex - b.originalIndex;
  });

  console.log(`XẾP HẠNG ĐỘI BÓNG (từ ${minMatches} trận trở lên)\n`);
  ranked.forEach((p, i) => {
    console.log(
      `${i + 1}. ${p.name} - Efficiency: ${p.efficiencyScore} | Performance: ${p.performanceScore} | Goals: ${p.goals}`
    );
  });

  console.log(`\nTổng số cầu thủ xếp hạng: ${ranked.length}`);
  console.log(`Cầu thủ xuất sắc nhất: ${ranked[0].name}`);

  const top3 = ranked.slice(0, 3);
  const avgEfficiency =
    (top3.reduce((sum, p) => sum + p.efficiencyScore, 0) / top3.length).toFixed(2);
  console.log(`Trung bình efficiency top 3: ${avgEfficiency}`);

  return ranked;
}

generateRankingReport(30, players);
