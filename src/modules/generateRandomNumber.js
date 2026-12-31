'use strict';

/**
 * Generate a random 4-digit number that does not start with 0
 * and does not contain any duplicate digits.
 *
 * @return {number} A random 4-digit number
 */
function generateRandomNumber() {
  const digits = [];

  while (digits.length < 4) {
    const num = Math.floor(Math.random() * 10);
    const isLeadingZero = digits.length === 0 && num === 0;

    if (!isLeadingZero && !digits.includes(num)) {
      digits.push(num);
    }
  }

  return Number(digits.join(''));
}

module.exports = {
  generateRandomNumber,
};
