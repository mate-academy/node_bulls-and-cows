'use strict';

function generateRandomNumber() {
  const firstDigits = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
  const firstIndex = Math.floor(Math.random() * firstDigits.length);
  const firstDigit = firstDigits[firstIndex];

  const remaining = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].filter(
    (digit) => digit !== firstDigit,
  );

  for (let i = remaining.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));

    [remaining[i], remaining[j]] = [remaining[j], remaining[i]];
  }

  return Number(firstDigit + remaining.slice(0, 3).join(''));
}

module.exports = {
  generateRandomNumber,
};
