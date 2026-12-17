'use strict';

function checkIsValidUserInput(userInput) {
  if (!/^\d{4}$/.test(userInput)) {
    return false;
  }

  const digits = userInput.split('');

  return new Set(digits).size === 4;
}

module.exports = {
  checkIsValidUserInput,
};
