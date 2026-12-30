'use strict';

const readline = require('readline');
const { generateRandomNumber } = require('./modules/generateRandomNumber');
const { checkIsValidUserInput } = require('./modules/checkIsValidUserInput');
const { getBullsAndCows } = require('./modules/getBullsAndCows');

function print(message) {
  // eslint-disable-next-line no-console
  console.log(message);
}

function startGame() {
  const secretNumber = generateRandomNumber();
  let attempts = 0;

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  print(
    'Welcome to Bulls & Cows! Guess the 4-digit number with unique digits.',
  );

  const askGuess = () => {
    rl.question('Enter your guess: ', (answer) => {
      if (!checkIsValidUserInput(answer)) {
        print(
          'Invalid input. Please enter exactly 4 different digits (e.g. 1234).',
        );
        askGuess();

        return;
      }

      attempts += 1;

      const guess = answer.trim();
      const { bulls, cows } = getBullsAndCows(secretNumber, guess);

      if (bulls === 4) {
        print(
          `Congratulations! You guessed ${secretNumber} in ${attempts} tries.`,
        );
        rl.close();

        return;
      }

      print(`Bulls: ${bulls}, Cows: ${cows}`);
      askGuess();
    });
  };

  askGuess();
}

if (require.main === module) {
  startGame();
}

module.exports = {
  startGame,
};
