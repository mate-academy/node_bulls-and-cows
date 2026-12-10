'use strict';

const { generateRandomNumber } = require('./modules/generateRandomNumber.js');
const { checkIsValidUserInput } = require('./modules/checkIsValidUserInput.js');
const { getBullsAndCows } = require('./modules/getBullsAndCows.js');
const { print, askQuestion, close } = require('./modules/io.js');

const PROMPT_MESSAGE =
  'Enter a 4-digit number with distinct digits (the first cannot be 0): ';

async function startGame() {
  const numberToGuess = generateRandomNumber();

  print('The game "Bulls and Cows" has begun!');

  while (true) {
    const guess = await askQuestion(PROMPT_MESSAGE);

    if (!checkIsValidUserInput(guess)) {
      print('Invalid input. Try again.');
      continue;
    }

    const { bulls, cows } = getBullsAndCows(guess, numberToGuess);

    print(`Bulls: ${bulls}, Cows: ${cows}`);

    if (bulls === 4) {
      print(`Hello! You guessed the number ${numberToGuess}!`);
      close();
      break;
    }
  }
}

startGame();
