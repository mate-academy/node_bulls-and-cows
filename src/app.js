'use strict';

const readline = require('node:readline');
const { generateRandomNumber } = require('./modules/generateRandomNumber');
const { checkIsValidUserInput } = require('./modules/checkIsValidUserInput');
const { getBullsAndCows } = require('./modules/getBullsAndCows');

function printLine(message) {
  process.stdout.write(`${message}\n`);
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const secret = generateRandomNumber();

printLine(
  'I have chosen a number with four different digits. Try to guess it!',
);
rl.setPrompt('Your guess: ');
rl.prompt();

rl.on('line', (answer) => {
  if (!checkIsValidUserInput(answer)) {
    if (answer.length !== 4) {
      printLine('Enter exactly 4 digits.');
    } else if (/[^0-9]/.test(answer)) {
      printLine('Enter only digits from 0 to 9.');
    } else if (answer[0] === '0') {
      printLine('The first digit cannot be zero.');
    } else {
      printLine('All digits must be unique.');
    }

    rl.prompt();

    return;
  }

  const { bulls, cows } = getBullsAndCows(Number(answer), secret);

  printLine(`Bulls: ${bulls}, cows: ${cows}`);

  if (bulls === 4) {
    printLine(`You guessed it! The secret number was ${secret}.`);
    rl.close();

    return;
  }

  rl.prompt();
});
