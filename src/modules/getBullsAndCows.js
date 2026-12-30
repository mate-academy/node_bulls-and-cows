'use strict';

function getBullsAndCows(secretNumber, guess) {
  const secret = String(secretNumber);
  const attempt = String(guess);

  let bulls = 0;
  let cows = 0;

  for (let i = 0; i < 4; i += 1) {
    if (attempt[i] === secret[i]) {
      bulls += 1;
    } else if (secret.includes(attempt[i])) {
      cows += 1;
    }
  }

  return { bulls, cows };
}

module.exports = {
  getBullsAndCows,
};
