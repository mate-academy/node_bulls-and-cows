const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function print(message) {
  // eslint-disable-next-line no-console
  console.log(message);
}

function askQuestion(query) {
  return new Promise((resolve) => {
    rl.question(query, (answer) => {
      resolve(answer.trim());
    });
  });
}

function close() {
  rl.close();
}

module.exports = {
  print,
  askQuestion,
  close,
};
