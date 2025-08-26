const leia = require("readline-sync");

console.log('Vamos verificar sua disponibilidade para doacao de sangue.');


const nome = leia.question('Digite seu nome: ');
const idade = leia.questionInt('Digite sua idade: ');
const doou = leia.question('Voce ja fez outras doacoes de sangue? (sim/nao): ').toLowerCase().trim().charAt(0);


    doou !== 's' && doou !== 'n' ? console.log('Resposta invalida, por favor responda com sim ou nao.') : verificarAptidao();
    while (doou !== 's' && doou !== 'n') {
        const doou = leia.question('Voce ja fez outras doacoes de sangue? (sim/nao): ').toLowerCase().trim().charAt(0);
        if (doou === 's' || doou === 'n') {
            verificarAptidao();
            break;
        } else {
            console.log('Resposta invalida, por favor responda com sim ou nao.');
        }
    }


function verificarAptidao() {
    if (idade <18 || idade > 69) {
        console.log(`${nome}, você NAO esta apto(a) para doar sangue.`);
    } else if (idade >= 60 && idade <= 69 && doou === 'n') {
        console.log(`${nome}, voce NAO esta apto(a) para doar sangue.`);
    } else {
        console.log(`${nome}, voce esta apto(a) para doar sangue.`);
    }
}
