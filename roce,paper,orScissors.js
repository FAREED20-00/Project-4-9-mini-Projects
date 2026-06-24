// Function to get and validate the user's choice
const getUserChoice = (userInput) => {
  userInput = userInput.toLowerCase();

  if (
    userInput === 'rock' ||
    userInput === 'paper' ||
    userInput === 'scissors' ||
    userInput === 'bomb'
  ) {
    return userInput;
  } else {
    console.log('Error! Please enter rock, paper, scissors, or bomb.');
  }
};

// Function to generate the computer's choice
const getComputerChoice = () => {
  const randomNumber = Math.floor(Math.random() * 3);

  switch (randomNumber) {
    case 0:
      return 'rock';
    case 1:
      return 'paper';
    case 2:
      return 'scissors';
  }
};

// Function to determine the winner
const determineWinner = (userChoice, computerChoice) => {
  // Secret cheat code
  if (userChoice === 'bomb') {
    return 'You used the secret cheat code and won!';
  }

  // Tie condition
  if (userChoice === computerChoice) {
    return 'The game is a tie!';
  }

  // User chooses rock
  if (userChoice === 'rock') {
    if (computerChoice === 'paper') {
      return 'The computer won!';
    } else {
      return 'You won!';
    }
  }

  // User chooses paper
  if (userChoice === 'paper') {
    if (computerChoice === 'scissors') {
      return 'The computer won!';
    } else {
      return 'You won!';
    }
  }

  // User chooses scissors
  if (userChoice === 'scissors') {
    if (computerChoice === 'rock') {
      return 'The computer won!';
    } else {
      return 'You won!';
    }
  }
};

// Function to play the game
const playGame = () => {
  // Change the argument to 'rock', 'paper', 'scissors', or 'bomb'
  const userChoice = getUserChoice('rock');

  const computerChoice = getComputerChoice();

  console.log(`You threw: ${userChoice}`);
  console.log(`The computer threw: ${computerChoice}`);

  console.log(determineWinner(userChoice, computerChoice));
};

// Start the game
playGame();