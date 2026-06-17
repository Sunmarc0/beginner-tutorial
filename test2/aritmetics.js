// arithmetic.js
const readline = require('readline/promises');

async function main() {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

    // 1. Chiede i numeri all'utente
    const input1 = await rl.question('Inserisci il primo numero: ');
    const input2 = await rl.question('Inserisci il secondo numero: ');

    // 2. Converte i testi in numeri reali
    const num1 = Number(input1);
    const num2 = Number(input2);

    // 3. Stampa direttamente i risultati dei calcoli
    console.log("Somma:", num1 + num2);
    console.log("Differenza:", num1 - num2);
    console.log("Prodotto:", num1 * num2);
    console.log("Quoziente:", num1 / num2);

    rl.close();
}

main();
