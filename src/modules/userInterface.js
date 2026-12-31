/* eslint-disable no-console */
'use strict';

const readline = require('readline/promises');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function askUser(question) {
  return rl.question(question);
}

function print(message) {
  return console.log(message);
}

function close() {
  return rl.close();
}

module.exports = {
  askUser,
  print,
  close,
};
