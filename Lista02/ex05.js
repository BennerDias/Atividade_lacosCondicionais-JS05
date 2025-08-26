// Com base na tabela abaixo, escreva um algoritmo que leia o código de um item (número inteiro entre 1 e 6) e a quantidade comprada deste item (número inteiro). A seguir, mostre na tela o valor total da conta e o nome do produto que foi comprado.

// Código do Produto
// Produto
// Preço Unitário
// 1
// Cachorro Quente
// R$ 10.00
// 2
// X-Salada
// R$ 15.00
// 3
// X-Bacon
// R$ 18.00
// 4
// Bauru
// R$ 12.00
// 5
// Refrigerante
// R$ 8.00
// 6
// Suco de laranja
// R$ 13.00

console.log('________________Bem vindo a lanchonete do Benner!_________________');
console.log('------------------------------------------------------------------');
console.log('Codigo do Produto |        Produto          | Preco Unitario');
console.log('        1        |     Cachorro Quente     |      R$ 10.00   ');
console.log('        2        |        X-Salada         |      R$ 15.00   ');
console.log('        3        |        X-Bacon          |      R$ 18.00   ');
console.log('        4        |         Bauru           |      R$ 12.00   ');
console.log('        5        |      Refrigerante       |      R$ 8.00    ');
console.log('        6        |      Suco de Laranja    |      R$ 13.00   ');
console.log('------------------------------------------------------------------');

const leia = require("readline-sync");
let total;

function pedido() {
    const codigo = leia.questionInt('Digite o codigo do produto desejado: ');
    const quantidade = leia.questionInt('Digite a quantidade desejada: ');

    switch (codigo) {
        case 1:
            total = 10 * quantidade;
            console.log(`Voce pediu ${quantidade} Cachorro(s) Quente(s). O valor total e R$ ${(10 * quantidade).toFixed(2)}`);
            break;
        case 2:
            total = 15 * quantidade;
            console.log(`Voce pediu ${quantidade} X-Salada(s). O valor total e R$ ${(15 * quantidade).toFixed(2)}`);
            break;
        case 3:
            total = 18 * quantidade;
            console.log(`Voce pediu ${quantidade} X-Bacon(s). O valor total e R$ ${(18 * quantidade).toFixed(2)}`);
            break;
        case 4:
            total = 12 * quantidade;
            console.log(`Voce pediu ${quantidade} Bauru(s). O valor total e R$ ${(12 * quantidade).toFixed(2)}`);
            break;
        case 5:
            total = 8 * quantidade;
            console.log(`Voce pediu ${quantidade} Refrigerante(s). O valor total e R$ ${(8 * quantidade).toFixed(2)}`);
            break;
        case 6:
            total = 13 * quantidade;
            console.log(`Voce pediu ${quantidade} Suco de Laranja(s). O valor total e R$ ${(13 * quantidade).toFixed(2)}`);
            break;
        default:
            console.log('Codigo invalido, por favor digite um codigo entre 1 e 6.');
            pedido();
            break;
    }
}

pedido();