// Com base na tabela abaixo, escreva um algoritmo que simule uma Calculadora simples. O programa deverá ler dois números reais: numero1 e numero2, e na sequência ler o Código da operação matemática (número inteiro entre 1 e 4). A seguir, mostre na tela o resultado da operação entre os 2 números. Caso o número da operação esteja fora do intervalo entre 1 e 4, mostre a mensagem na tela Operação Inválida!

const leia = require("readline-sync");

console.log('====================================================')
console.log('*******************CALCULADORA**********************')
console.log('====================================================')
console.log('         CÓDIGO        |        OPERAÇÃO            ')
console.log('====================================================')
console.log('            1          |        SOMA                ')
console.log('            2          |        SUBTRAÇÃO           ')
console.log('            3          |        MULTIPLICAÇÃO       ')
console.log('            4          |        DIVISÃO             ')
console.log('====================================================')

function calculadora(){
    const numero1 = leia.questionFloat('Digite o primeiro valor : ')
    const numero2 = leia.questionFloat('Digite o segundo valor : ')
    let operacao = leia.question('Defina qual será a operação, escolha entre (1-4): ')
    let total;

    while (operacao < 1 || operacao > 4){
        console.log('Opção inválida, digite um valor válido entre (1-4)')
        operacao = leia.question('Defina qual será a operação, escolha entre (1-4): ')
    }

    if(operacao == 1){
        total = numero1 + numero2
        console.log(`O resultado é ${total}`)
    } else if (operacao == 2){
        total = numero1 - numero2
        console.log(`O resultado é ${total}`)
    } else if (operacao == 3){
        total = numero1 * numero2
        console.log(`O resultado é ${total}`)
    } else {
        total = numero1 / numero2
        console.log(`O resultado é ${total}`)
    }
}
calculadora();