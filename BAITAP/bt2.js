const player = {
    name: "De Bruyne",
    position: "Midfielder",
    goals: 8,
    assists: 25,
    matchesPlayed: 35,
};

player.performancePerMatch = ((player.goals+player.assists)/player.matchesPlayed).toFixed(2);

function addPerformance(player) {
    console.log(`
name: "${player.name}"
position: "${player.position}"
goals: ${player.goals}
assists: ${player.assists}
matchesPlayed: ${player.matchesPlayed}
performancePerMatch: ${player.performancePerMatch}
isKeyPlayer: ${player.performancePerMatch >= 1 ? true : false}
`);
}
addPerformance(player)