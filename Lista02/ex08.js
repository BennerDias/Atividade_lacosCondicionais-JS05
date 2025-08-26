const leia = require("readline-sync");

console.log('====================================================')
console.log('*****************BANCO LARANJADO********************')
console.log('====================================================')
console.log('         CÓDIGO        |        OPERAÇÃO            ')
console.log('====================================================')
console.log('            1          |        SALDO               ')
console.log('            2          |        SAQUE               ')
console.log('            3          |        DEPÓSITO            ')
console.log('====================================================')

let deposito, saque, saldo = 1500;

function operacaoBancaria(){
    const operacaoDesejada = leia.questionInt('Digite a operacao desejada entre (1-3): ')

    if(operacaoDesejada == 1){
        console.log(`SALDO = R$ ${saldo}`)
    }else if(operacaoDesejada == 3){
        deposito = leia.questionFloat('Qual valor voce deseja depositar? ')
        saldo += deposito;
        console.log(`Seu novo saldo e de R$ ${saldo}`)
    } else if(operacaoDesejada == 2){
        if (saldo < saque || saldo <= 0){
            console.log('Não ha saldo para saque.')
            console.log(`Seu saldo e de ${saldo}`)
        } else {
            saque = leia.questionFloat('Qual valor voce deseja sacar? ')
            saldo -= saque;
            console.log(`Seu novo saldo e de R$ ${saldo}`)
        }
    } else {
        console.log('Número inválido, digite um valor entre 1-3 para operacoes')
    }
}
operacaoBancaria();