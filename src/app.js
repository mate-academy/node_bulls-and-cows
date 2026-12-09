'use strict';
/* eslint-disable no-console */

const readline = require('readline');
const { generateRandomNumber } = require('./modules/generateRandomNumber');
const { checkIsValidUserInput } = require('./modules/checkIsValidUserInput');
const { getBullsAndCows } = require('./modules/getBullsAndCows');

const terminal = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const numberToGuess = generateRandomNumber();
let attempts = 0;

function askGuess() {
  terminal.question(
    'Enter a 4-digit number with different digits: ',
    (input) => {
      const guess = input.trim();

      if (!checkIsValidUserInput(guess)) {
        console.log(
          'Invalid input: use 4 different digits, not starting with 0.',
        );
        askGuess();

        return;
      }

      attempts++;

      const { bulls, cows } = getBullsAndCows(Number(guess), numberToGuess);

      if (bulls === 4) {
        console.log(
          `You won! The number was ${numberToGuess}. Attempts: ${attempts}`,
        );
        terminal.close();

        return;
      }

      console.log(`Bulls: ${bulls}, Cows: ${cows}`);
      askGuess();
    },
  );
}

console.log('Welcome to Bulls & Cows!');
askGuess();
