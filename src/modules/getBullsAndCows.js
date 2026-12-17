'use strict';

function getBullsAndCows(userInput, numberToGuess) {
  const userDigits = String(userInput).split('');
  const guessDigits = String(numberToGuess).split('');

  let bulls = 0;
  let cows = 0;

  for (let i = 0; i < 4; i++) {
    if (userDigits[i] === guessDigits[i]) {
      bulls++;
    } else if (guessDigits.includes(userDigits[i])) {
      cows++;
    }
  }

  return { bulls, cows };
}

module.exports = {
  getBullsAndCows,
};
