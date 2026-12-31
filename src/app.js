'use strict';
/* eslint-disable no-console */

const readline = require('readline/promises');
const { generateRandomNumber } = require('./modules/generateRandomNumber');
const { checkIsValidUserInput } = require('./modules/checkIsValidUserInput');
const { getBullsAndCows } = require('./modules/getBullsAndCows');

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const generatedNum = generateRandomNumber();

  while (true) {
    const answer = await rl.question('Enter a number: ');

    if (!checkIsValidUserInput(answer)) {
      console.log('Please enter a number of 4 different digits');
      continue;
    }

    const result = getBullsAndCows(+answer, generatedNum);

    console.log(result);

    if (result.bulls === 4) {
      console.log('You win!');
      break;
    }
  }

  rl.close();
}

main();
