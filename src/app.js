'use strict';
/* eslint-disable no-console */

const { generateRandomNumber } = require('./modules/generateRandomNumber');
const { checkIsValidUserInput } = require('./modules/checkIsValidUserInput');
const { getBullsAndCows } = require('./modules/getBullsAndCows');
const { ask, print, close } = require('./modules/inputOutput');

const numberToGuess = generateRandomNumber();
let attempts = 0;

function askGuess() {
  ask('Enter a 4-digit number with different digits: ', (guess) => {
    if (!checkIsValidUserInput(guess)) {
      print('Invalid input: use 4 different digits, not starting with 0.');
      askGuess();

      return;
    }

    attempts++;

    const { bulls, cows } = getBullsAndCows(Number(guess), numberToGuess);

    if (bulls === 4) {
      print(`You won! The number was ${numberToGuess}. Attempts: ${attempts}`);
      close();

      return;
    }

    print(`Bulls: ${bulls}, Cows: ${cows}`);
    askGuess();
  });
}

print('Welcome to Bulls & Cows!');
askGuess();
