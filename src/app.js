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

function askForGuess() {
  rl.question('Enter your number: ', (userInput) => {
    if (!checkIsValidUserInput(userInput)) {
      askForGuess();

      return;
    }

    const { bulls, cows } = getBullsAndCows(Number(userInput), numberToGuess);

    // eslint-disable-next-line no-console
    console.log(`Bulls: ${bulls}, Cows: ${cows}`);

    if (bulls === 4) {
      rl.close();

      return;
    }

    askForGuess();
  });
}

askForGuess();
