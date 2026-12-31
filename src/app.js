'use strict';
/* eslint-disable no-console */

const { generateRandomNumber } = require('./modules/generateRandomNumber');
const { checkIsValidUserInput } = require('./modules/checkIsValidUserInput');
const { getBullsAndCows } = require('./modules/getBullsAndCows');
const { askUser, print, close } = require('./modules/userInterface');

async function main() {
  const generatedNum = generateRandomNumber();

  while (true) {
    const answer = await askUser('Enter a number: ');

    if (!checkIsValidUserInput(answer)) {
      console.log('Please enter a number of 4 different digits');
      continue;
    }

    const result = getBullsAndCows(+answer, generatedNum);

    console.log(result);

    if (result.bulls === 4) {
      print('You win!');
      break;
    }
  }

  close();
}

main();
