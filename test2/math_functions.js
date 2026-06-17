#!/usr/bin/env node
function factorial(n) { if (n < 0) return undefined; let res=1; for (let i=1; i<=n; i++) res*=i; return res; }
function isPrime(n) { if (n<=1) return false; if (n<=3) return true; if (n%2===0 || n%3===0) return false; for (let i=5; i*i<=n; i+=6) if (n%i===0 || n%(i+2)===0) return false; return true; }
function fibonacci(n) { if (n<0) return undefined; const seq=[0,1]; for (let i=2; i<=n; i++) seq[i]=seq[i-1]+seq[i-2]; return seq[n]; }
const readline = require('readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question('Enter a number: ', ans => { const num=parseInt(ans); if (isNaN(num)) { console.log('Invalid'); rl.close(); return;} console.log(`Factorial: ${factorial(num)}`); console.log(`Prime? ${isPrime(num)}`); console.log(`Fibonacci: ${fibonacci(num)}`); rl.close(); });
