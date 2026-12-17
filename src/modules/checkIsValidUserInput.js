'use strict';

function checkIsValidUserInput(userInput) {
  if (!/^[1-9]\d{3}$/.test(userInput)) {
    return false;
  }

  const digits = userInput.split('');

  return new Set(digits).size === 4;
}

module.exports = {
  checkIsValidUserInput,
};
