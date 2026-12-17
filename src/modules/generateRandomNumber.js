'use strict';

function generateRandomNumber() {
  const digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

  digits.sort(() => Math.random() - 0.5);

  if (digits[0] === 0) {
    [digits[0], digits[1]] = [digits[1], digits[0]];
  }

  const randomNumber = digits.slice(0, 4).join('');

  return Number(randomNumber);
}

module.exports = {
  generateRandomNumber,
};
