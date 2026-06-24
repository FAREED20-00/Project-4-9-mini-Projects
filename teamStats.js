const team = {
  _players: [
    {
      firstName: 'Pablo',
      lastName: 'Sanchez',
      age: 11
    },
    {
      firstName: 'Pete',
      lastName: 'Wheeler',
      age: 12
    },
    {
      firstName: 'Ricky',
      lastName: 'Johnson',
      age: 10
    }
  ],

  _games: [
    {
      opponent: 'Broncos',
      teamPoints: 42,
      opponentPoints: 27
    },
    {
      opponent: 'Sharks',
      teamPoints: 35,
      opponentPoints: 30
    },
    {
      opponent: 'Warriors',
      teamPoints: 28,
      opponentPoints: 24
    }
  ],

  get players() {
    return this._players;
  },

  get games() {
    return this._games;
  },

  addPlayer(newFirstName, newLastName, newAge) {
    const player = {
      firstName: newFirstName,
      lastName: newLastName,
      age: newAge
    };

    this._players.push(player);
  },

  addGame(newOpponent, newTeamPoints, newOpponentPoints) {
    const game = {
      opponent: newOpponent,
      teamPoints: newTeamPoints,
      opponentPoints: newOpponentPoints
    };

    this._games.push(game);
  }
};

// Add a new player
team.addPlayer('Bugs', 'Bunny', 76);

// Log players
console.log(team.players);

// Add a new game
team.addGame('Titans', 100, 98);

// Log games
console.log(team.games);