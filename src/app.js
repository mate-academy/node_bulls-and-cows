'use strict';
import readline from 'node:readline';
import { generateRandomNumber } from './modules/generateRandomNumber';
import { checkIsValidUserInput } from './modules/checkIsValidUserInput';
import { getBullsAndCows } from './modules/getBullsAndCows';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function getUserInput() {
  return new Promise((resolve) => {
    rl.question('Guess the number: ', (answer) => {
      resolve(answer);
    });
  });
}

async function playGame() {
  const numberToGuess = generateRandomNumber();

  while (true) {
    const userInput = await getUserInput();

    if (!checkIsValidUserInput(userInput)) {
      throw new Error('Invalid Input!');
    }

    const { bulls, cows } = getBullsAndCows(Number(userInput), numberToGuess);

    // eslint-disable-next-line no-console
    console.log(`Bulls: ${bulls}, Cows: ${cows}`);

    if (bulls === 4) {
      rl.close();
      break;
    }
  }
}

playGame();
