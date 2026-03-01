const players = [
  { name: "Messi", years: 18, salary: 100 },
  { name: "Ronaldo", years: 20, salary: 90 },
  { name: "Neymar", years: 12, salary: 80 },
  { name: "De Bruyne", years: 14, salary: 60 },
  { name: "Kante", years: 10, salary: 30 },
  { name: "Van Dijk", years: 11, salary: 40 },
  { name: "Modric", years: 22, salary: 70 }
];

function analyzeSalary(minYears, teamPlayers) {
  const filtered = teamPlayers.filter(player => player.years >= minYears);

  if (filtered.length === 0) {
    return {
      totalSalary: 0,
      highestPaid: null,
      lowestPaid: null
    };
  }

  const totalSalary = filtered.reduce((sum, player) => sum + player.salary, 0);

  const highestPaid = filtered.reduce((max, player) => player.salary > max.salary ? player : max);

  const lowestPaid = filtered.reduce((min, player) => player.salary < min.salary ? player : min);

  return {
    totalSalary,
    highestPaid,
    lowestPaid
  };
}

console.log(analyzeSalary(10, players));
console.log(analyzeSalary(30, players));
