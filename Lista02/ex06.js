// Com base na tabela abaixo, escreva um algoritmo que leia o Nome do Colaborador (string), o Código do Cargo do Colaborador (número inteiro entre 1 e 6) e o Salário (número real). A seguir, mostre na tela o Nome do Colaborador, o Cargo e o novo Salário reajustado.

console.log('_____________________Reajuste salarial 2025!______________________');
console.log('------------------------------------------------------------------');
console.log('Codigo do Produto |        Produto          | Preco Unitario');
console.log('        1         |      Gerente            |     10%   ');
console.log('        2         |      Vendedor           |      7%   ');
console.log('        3         |      Supervisor         |      9%   ');
console.log('        4         |      Motorista          |      6%   ');
console.log('        5         |      Estoquista         |      5%   ');
console.log('        6         |      Técnico de TI      |      8%   ');
console.log('------------------------------------------------------------------');

const leia = require("readline-sync");

function defFuncionario(){
    const nome = leia.question("Digite o nome do colaborador: ");
    const codigo = leia.questionInt("Digite o codigo do cargo (1 a 6): ");
    const salario = leia.questionFloat("Digite o salario atual: R$ ");

    return {nome, codigo, salario};
}

function calcularReajuste(funcionario) {
    const { nome, codigo, salario } = funcionario;
    let salarioReajustado;
    
    switch (codigo){
        case 1:
            salarioReajustado = salario * 1.10
            console.log(`${nome} seu salário reajustado é de R$ ${salarioReajustado.toFixed(2)}`)
            break
        case 2:
            salarioReajustado = salario * 1.07
            console.log(`${nome} seu salário reajustado é de R$ ${salarioReajustado.toFixed(2)}`)
            break
        case 3:
            salarioReajustado = salario * 1.09
            console.log(`${nome} seu salário reajustado é de R$ ${salarioReajustado.toFixed(2)}`)
            break
        case 4:
            salarioReajustado = salario * 1.06
            console.log(`${nome} seu salário reajustado é de R$ ${salarioReajustado.toFixed(2)}`)
            break
        case 5:
            salarioReajustado = salario * 1.05
            console.log(`${nome} seu salário reajustado é de R$ ${salarioReajustado.toFixed(2)}`)
            break
        case 6:
            salarioReajustado = salario * 1.08
            console.log(`${nome} seu salário reajustado é de R$ ${salarioReajustado.toFixed(2)}`)
            break
        default:
            console.log('código inválido, insira um código entre 1-6')
    } 
}

const funcionario = defFuncionario();
calcularReajuste(funcionario);
