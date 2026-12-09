'use strict';
/* eslint-disable no-console */

const readline = require('readline');

let terminal = null;

function getTerminal() {
  if (!terminal) {
    terminal = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
  }

  return terminal;
}

function ask(question, callback) {
  getTerminal().question(question, (answer) => callback(answer.trim()));
}

function print(message) {
  console.log(message);
}

function close() {
  if (terminal) {
    terminal.close();
    terminal = null;
  }
}

module.exports = {
  ask,
  print,
  close,
};
