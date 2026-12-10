'use strict';

const readline = require('readline');
const { generateRandomNumber } = require('./modules/generateRandomNumber.js');
const { checkIsValidUserInput } = require('./modules/checkIsValidUserInput.js');
const { getBullsAndCows } = require('./modules/getBullsAndCows.js');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const numberToGuess = generateRandomNumber();

function askGuess() {
  rl.question(
    'Enter a 4-digit number with distinct digits (the first cannot be 0): ',
    (answer) => {
      const guess = answer.trim();

      if (!checkIsValidUserInput(guess)) {
        // eslint-disable-next-line no-console
        console.log('Invalid input. Try again.');
        askGuess();

        return;
      }

      const { bulls, cows } = getBullsAndCows(guess, numberToGuess);

      // eslint-disable-next-line no-console
      console.log(`Bulls: ${bulls}, Cows: ${cows}`);

      if (bulls === 4) {
        // eslint-disable-next-line no-console
        console.log(`Hello! You guessed the number ${numberToGuess}!`);
        rl.close();

        return;
      }
      askGuess();
    },
  );
}

// eslint-disable-next-line no-console
console.log('The game "Bulls and Cows" has begun!');
askGuess();
