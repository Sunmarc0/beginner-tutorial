#!/usr/bin/env node
const readline = require('readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
function getRandomInt(min, max) { min = Math.ceil(min); max = Math.floor(max); return Math.floor(Math.random() * (max - min + 1)) + min; }
const secretNumber = getRandomInt(1, 20);
let attempts = 0, maxAttempts = 5;
function askGuess() {
  if (attempts >= maxAttempts) { console.log(`Game over. The number was ${secretNumber}.`); rl.close(); return; }
  rl.question('Guess a number between 1 and 20: ', answer => {
    const guess = parseInt(answer); attempts++;
    if (guess === secretNumber) { console.log('Congratulations!'); rl.close(); }
    else if (guess < secretNumber) { console.log('Too low.'); askGuess(); }
    else if (guess > secretNumber) { console.log('Too high.'); askGuess(); }
    else { console.log('Invalid input.'); askGuess(); }
  });
}
askGuess();

