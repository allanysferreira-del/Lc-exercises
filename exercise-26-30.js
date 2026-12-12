//BLOCO 5 while 

// Carrinho de compras 

// let itens = 0;
// let maisCaro = 0;
// let total = 0;

// while (true) {
//     let entrada = prompt("Preco do produto (ou 'fim' para encerrar):");
//     if (entrada.toLowerCase() === "fim")
//         break;

//     let preco = Number(entrada);
//     itens += preco;
//     total += preco;
//     if (preco > maisCaro) maisCaro = preco;
// }

// if (total > 300) {
//     total = total * 0.90;
//     console.log("Desconto de 10% aplicado!");
// }

// console.log(`Itens: ${itens} | Mais caro: R$ ${maisCaro.toFixed(2)} | Total: R$ ${total.toFixed(2)}`);


// Bateria do celular

let bateria = 100;
let gastoHr = Number(prompt("Gasto da bateria por hora (%): "));
let horas = 0;
let horaEco = null;
let econimiaAtv = false;

while (bateria > 0) {
    horas++;
if (bateria <= 15 && !econimiaAtv) { 
    econimiaAtv = true;
    horaEco = horas;
    gastoHr = gastoHr / 2;
}
bateria -= gastoHr;
}
console.log(`Modo economia ligou na hora ${horaEco}. Bateria acabou em ${horas} horas.`);

// Quando o dinheiro dobra?

// let inicial = Number(prompt("Valor investido (R$):"));
// let taxa = Number(prompt("Taxa de endimento mensal (%):")) / 100;

// let saldo = inicial;
// let meta = inicial * 2;
// let meses = 0;

// while (saldo < meta) {
//     meses++;
//     saldo += saldo * taxa;
    
// }

// console.log(`Demorou ${meses} meses para dobrar. Saldo final R$ ${saldo.toFixed(2)}`);

// O computador adivinha 

// let min = 1;
// let max = 100;
// let tentativas = 0;
// let acertou = false;

// while (!acertou) {
//     tentativas++;
//     let chute = Math.floor((min + max) / 2);
//     let resp = prompt(`O número é ${chute}? (maior / menor / acertou)`).toLowerCase();

//     if (resp === "acertou") {
//         acertou = true;
//         console.log(`Acertei (${chute}) em ${tentativas} tentativas!`);

//     } else if ( resp === "maior") {
//         min = chute + 1;
//     } else if (resp === "menor") {
//         max = chute - 1;
//     }
// }

// Desafio integrador - máquina de snacks

let estA1 = 3, estA2 = 2, estB1 = 2, estB2 = 1;
let faturamento = 0;
let vendas = 0;

while (true) {
  let codigo = prompt("Escolha o snack (A1, A2, B1, B2) ou 'sair':").toUpperCase();
  if (codigo === "SAIR") break;

  let preco = 0;
  let disponivel = false;

  switch (codigo) {
    case "A1":
      if (estA1 > 0) { preco = 3.50; disponivel = true; estA1--; }
      break;
    case "A2":
      if (estA2 > 0) { preco = 6.00; disponivel = true; estA2--; }
      break;
    case "B1":
      if (estB1 > 0) { preco = 7.50; disponivel = true; estB1--; }
      break;
    case "B2":
      if (estB2 > 0) { preco = 5.00; disponivel = true; estB2--; }
      break;
    default:
      console.log("Código inválido!");
      continue;
  }

  if (!disponivel) {
    console.log("Produto esgotado!");
    continue;
  }

  let pago = 0;
  while (pago < preco) {
    let falta = preco - pago;
    let inserido = Number(prompt(`Valor: R$ ${preco.toFixed(2)} | Falta: R$ ${falta.toFixed(2)}. Insira dinheiro:`));
    pago += inserido;
  }

  let troco = pago - preco;
  faturamento += preco;
  vendas++;
  console.log(`Compra concluída! Troco: R$ ${troco.toFixed(2)}`);
}

console.log(`Máquina desligada. Vendas: ${vendas} | Faturamento total: R$ ${faturamento.toFixed(2)}`);

