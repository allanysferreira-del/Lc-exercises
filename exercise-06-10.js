//Comparações if, else, e else if

// //-Etanol ou gasolina
// let etanol = Number(prompt("Preço do etanol (R$):"));
// let gasolina = Number(prompt("Preço da gasolina (R$):"));

// let proporcao = etanol / gasolina;
// let percentual = proporcao * 100;

// if (proporcao <= 0.70) {
//     console.log(`Abasteça com etanol (custa ${percentual.toFixed(1)}% do valor da gasolina).`);
// } else {
//     console.log(`Abasteça com gasolina (etanol custa ${percentual.toFixed(1)}% da gasolina, acima dos 70%).`);
// }

//Frete da loja Virtual

let valorCompra = Number(prompt("Valor da compra (R$):"));
let peso = Number(prompt("Peso do pacote (kg):"));
let frete = 0;

if (valorCompra > 250) {
    frete = 0;
} else if (peso <= 1) {
    frete = 15;
} else if (peso <= 5) {
    frete = 25;
} else {

    let excedente = peso - 5;
    frete = 25 + (excedente * 4);
}

console.log(`Valor do frete: R$ ${frete.toFixed(2)}`);

// Bilheteria do cinema

// let idade = Number(prompt("Idade:"));
// let estudante = prompt("É estudante? sim/não").toLowerCase();
// let dia = prompt("Dia da semana:").toLowerCase;
// let preco = 40;

// if (idade < 12 || idade >= 60 || estudante === "sim" || dia === "terça" || dia === "terca"){
    
//     preco = 20;
// }
// console.log(`Valor do ingresso: R$ ${preco.toFixed(2)}`);

// Saudação pelo Horário

let hora = Number(prompt("Hora (0 a 23):"));
let minuto = Number(prompt("Minuto (0 a 59):"));

if (hora < 0 || hora > 23 || minuto < 0 || minuto > 59){
    console.log("Horário inválido!");
} else if (hora < 6){
    console.log("Boa madrugada!");
} else if (hora < 12){
    console.log("Bom dia!");
} else {
    console.log("Boa noite!");
}

// Margem Consignável

// let salario = Number(prompt("Salário (R$):"));
// let parcela = Number(prompt("Valor da parcela (R$"));
// let margemMaxima = salario * 0.30;

// if (parcela <= margemMaxima) {
//     console.log("Aprovado!");
// } else {
//     console.log(`Negado! A parcela máxima permitida é R$ ${margemMáxima.toFixed(2)}`);

// }



