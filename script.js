let dinheiro = 1000;
let producao = 50;
let pontos = 0;

const climas = [
"☀️ Ensolarado",
"🌧️ Chuvoso",
"⛈️ Tempestade",
"☁️ Nublado"
];

let climaAtual = climas[0];

function novoClima(){

let sorteio =
Math.floor(Math.random()*climas.length);

climaAtual = climas[sorteio];

document.getElementById("clima").innerHTML =
climaAtual;

}

function irrigar(){

if(climaAtual === "☀️ Ensolarado"){

producao += 10;
pontos += 5;

mensagem("💧 Irrigação eficiente!");

}
else{

mensagem("💧 A irrigação não foi necessária.");

}

atualizar();

}

function proteger(){

if(climaAtual === "⛈️ Tempestade"){

pontos += 10;

mensagem("🛡️ Plantação protegida!");

}
else{

mensagem("🛡️ Nenhum risco climático.");

}

atualizar();

}

function colher(){

let lucro = producao * 5;

dinheiro += lucro;

mensagem("🌾 Colheita realizada! Lucro R$ " + lucro);

producao = 0;

atualizar();

}

function atualizar(){

document.getElementById("dinheiro").innerText =
dinheiro;

document.getElementById("producao").innerText =
producao;

document.getElementById("pontos").innerText =
pontos;

}

function mensagem(texto){

document.getElementById("mensagem").innerHTML =
texto;

}

atualizar();