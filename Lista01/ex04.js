const leia = require("readline-sync");

console.log('Descreva as características de um tipo de animal para identificarmos qual e esse animal.');
console.log('============================================================================================');

function definirPrimeiraFase(){
const pergunta1 = leia.question('Esse animal e Vertebrado(V) ou Invertebrado(I)? Sinta-se a vontade para incluir apenas as iniciais em parenteses. = ').toLowerCase().trim().charAt(0);
    if (pergunta1 === 'v') {
        definirSegundaFaseVertebrado();
    } else if (pergunta1 === 'i') {
        definirSegundaFaseInvertebrado();
    } else {
        console.log('Resposta invalida, por favor responda com V ou I.');
        definirPrimeiraFase();
    }
}
function definirSegundaFaseInvertebrado(definirPrimeiraFase){
    const pergunta2 = leia.question('Esse animal e Inseto(I) ou Anelideo(A)? Sinta-se a vontade para incluir apenas as iniciais em parenteses. = ').toLowerCase().trim().charAt(0);
    if (pergunta2 === 'i') {
        definirTerceiraFaseInseto();
    } else if(pergunta2 === 'a') {
        definirTerceiraFaseAnelideo();
    } else {
        console.log('Resposta invalida, por favor responda com I ou A.');
        definirSegundaFaseInvertebrado();
    }
}

function definirTerceiraFaseAnelideo(definirSegundaFaseInvertebrado){
    const pergunta3 = leia.question('Esse animal e Hematofago(H) ou Onivoro(O)? Sinta-se a vontade para incluir apenas as iniciais em parenteses. = ').toLowerCase().trim().charAt(0);
    if (pergunta3 === 'h') {
        console.log('O animal e uma Sanguessuga.');
    } else if (pergunta3 === 'o') {
        console.log('O animal e uma Minhoca.');
    } else {
        console.log('Resposta invalida, por favor responda com H ou O.');
        definirTerceiraFaseAnelideo();
    }
}

function definirTerceiraFaseInseto(definirSegundaFaseInvertebrado){
    const pergunta3 = leia.question('Esse animal e Hematofago(HM) ou Herbivoro(HB)? Sinta-se a vontade para incluir apenas as iniciais em parenteses. = ').toLowerCase().trim();
    if (pergunta3 === 'hm' || pergunta3 === 'hematofago') {
        console.log('O animal e uma Pulga.');
    } else if (pergunta3 === 'hb' || pergunta3 === 'herbivoro') {
        console.log('O animal e uma Lagarta.');
    } else {
        console.log('Resposta invalida, por favor responda com HM ou HB.');
        definirTerceiraFaseInseto();
    }
}

function definirSegundaFaseVertebrado(definirPrimeiraFase){
const pergunta2 = leia.question('Esse animal e um Mamifero(M) ou Ave(A) Sinta-se a vontade para incluir apenas as iniciais em parenteses. = ').toLowerCase().trim().charAt(0);
    if (pergunta2 === 'm') {
        definirTerceiraFaseMamifero();
    } else if(pergunta2 === 'a') {
        definirTerceiraFaseAve();
    } else {
        console.log('Resposta invalida, por favor responda com M ou A.');
        definirSegundaFaseVertebrado();
    }   
}

function definirTerceiraFaseAve(definirSegundaFaseVertebrado){
    const pergunta3 = leia.question('Esse animal e Carnivoro(C) ou Onivoro(O)? Sinta-se a vontade para incluir apenas as iniciais em parenteses. = ').toLowerCase().trim().charAt(0);
    if (pergunta3 === 'c') {
        console.log('O animal e uma Aguia.');
    } else if (pergunta3 === 'o') {
        console.log('O animal e uma Pomba.');
    } else {
        console.log('Resposta invalida, por favor responda com C ou O.');
        definirTerceiraFaseAve();
    }
}

function definirTerceiraFaseMamifero(definirSegundaFaseVertebrado){
    const pergunta3 = leia.question('Esse animal e Onivoro(O) ou Herbivoro(H)? Sinta-se a vontade para incluir apenas as iniciais em parenteses. = ').toLowerCase().trim().charAt(0);
    if (pergunta3 === 'o') {
        console.log('O animal e um Homem.');
    } else if (pergunta3 === 'h') {
        console.log('O animal e uma Vaca.');
    } else {
        console.log('Resposta invalida, por favor responda com O ou H.');
        definirTerceiraFaseMamifero();
    }
}


definirPrimeiraFase();