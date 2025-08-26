// Desenvolva um algoritmo que leia 3 valores inteiros A, B e C e imprima na tela se a soma de 
// A + B é maior, menor ou igual a C.

const leia = require("readline-sync");

console.log('Vamos definir se a soma de A + B é maior, menor ou igual a C.');
console.log('-------------------------------------------------------');
const valorA = (leia.questionInt('Digite o valor de A: '));
const valorB = (leia.questionInt('Digite o valor de B: '));
const valorC = (leia.questionInt('Digite o valor de C: '));

const soma = valorA + valorB;

function calculo() {
    (soma > valorC) ? console.log(`A soma de A + B é maior que C.`) : (soma < valorC) ? console.log(`A soma de A + B é menor que C.`) : console.log(`A soma de A + B é igual a C.`);
}
calculo();