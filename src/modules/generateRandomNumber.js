'use strict';

/**
 * Generate a random 4-digit number that does not start with 0
 * and does not contain any duplicate digits.
 *
 * @return {number} A random 4-digit number
 */

function getRandomDigit(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateRandomNumber() {
  let result = String(getRandomDigit(1, 9));

  while (result.length < 4) {
    const digit = String(getRandomDigit(0, 9));

    if (!result.includes(digit)) {
      result += digit;
    }
  }

  return Number(result);
}

module.exports = {
  generateRandomNumber,
};
