'use strict';

function checkIsValidUserInput(input) {
  if (typeof input !== 'string') {
    return false;
  }

  const trimmed = input.trim();

  if (!/^[1-9]\d{3}$/.test(trimmed)) {
    return false;
  }

  return new Set(trimmed).size === 4;
}

module.exports = {
  checkIsValidUserInput,
};
