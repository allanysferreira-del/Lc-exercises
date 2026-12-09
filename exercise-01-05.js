// Variáveis, operadores e console

//-Racha da conta
let valorConta = Number(prompt("Valor da conta (R$):"));
let pessoas = (Number(prompt("Número de pessoas:")));
let servico = prompt("Terá os 10% do serviço? (sim/não)").toLowerCase;

if (servico === "sim") {
    valorConta = valorConta * 1.10;
}

let valorPorpessoa = valorConta / pessoas;
console.log(`Cada pessoa paga: R$ ${valorPorpessoa.toFixed(2)}`);

// //-Bilhete Único
// let saldo = Number(prompt("Saldo do cartão (R$):"));
// let tarifa = 5.00;

// let viagens = Math.floor(saldo / tarifa);
// let sobra = saldo % tarifa;

// console.log(`Cobre ${viagens} viagens e sobra R$ ${sobra.toFixed(2)}`);

//Tempo de download
let tamanhoGB = Number(prompt("Tamanho do arquivo (GB):"));
let velocidadeMbps = Number(prompt("Velocidade da internet (Mbps):"));

let tamanhoMb = tamanhoGB * 8192;
let totalSegundos = tamanhoMb / velocidadeMbps;

let minutos = Math.floor(totalSegundos / 60);
let segundos = Math.floor(totalSegundos % 60);

console.log(`Tempo estimado: ${minutos} minutos e ${segundos} segundos.`);

// //-Troco do caixa
// let troco = Number(prompt("Valor do troco (R$):"));

// let n100 = Math.floor(troco / 100);
// troco = troco % 100;
// let n50 = Math.floor(troco / 50);
// troco = troco % 50;

// let n20 = Math.floor(troco / 20);
// troco = troco % 20;
// let n10 = Math.floor(troco / 10);
// troco = troco % 10;

// let n5 = Math.floor(troco / 5);
// troco = troco % 5;
// let n2 = Math.floor(troco / 2);
// troco = troco % 2;

// console.log(`Notas: 100(${n100}), 50(${n50}), 20(${n20}), 10(${n10}), 5(${n5}), 2(${n2})`);

//-Custo da viagem

let distancia = Number(prompt("Distancia até o destino (km):"));
let consumo = Number(prompt("Consumo do carro (km/1):"));
let precoL = Number(prompt("Preço do litro (R$):"));

let distanciaTotal = distancia * 2;
let litrosNecessarios = distanciaTotal / consumo;
let custoTotal = litrosNecessarios * precoL;
let custoPorKm = precoL / consumo;

console.log(`Custo ida e volta: R$ ${custoTotal.toFixed(2)} | Custo por km: R$ ${custoPorKm.toFixed(2)}`);


