//Qual plano de Celular

// let gb = Number(prompt("Quantos GB você usa por mês?"));
// let custoA = 55;
// let custoB = 30;

// if (gb > 5) {
//     custoB += (gb - 5) * 3;
// }

// if (gb > 20) {
//   console.log(`Plano A não serve. Use o Plano B por R$ ${custoB.toFixed(2)}`);
// } else if (custoA < custoB) {
//   console.log(`Plano A é mais barato (R$ ${custoA.toFixed(2)}). Economia de R$ ${(custoB - custoA).toFixed(2)}`);
// } else if (custoB < custoA) {
//   console.log(`Plano B é mais barato (R$ ${custoB.toFixed(2)}). Economia de R$ ${(custoA - custoB).toFixed(2)}`);
// } else {
//   console.log(`Os dois planos custam o mesmo: R$ ${custoA.toFixed(2)}`);
// }

//Prioridade do chamado

// let urgencia = Number(prompt("Urgência (1 a 3):"));
// let impacto = Number(prompt("Impacto (1 a 3):"));

// let soma = urgencia + impacto;

// if (urgencia === 3 && impacto === 3) {

//   console.log("P1 Crítico");
// } else if (soma === 5) {

//   console.log("P2 Alto");
// } else if (soma === 3 || soma === 4) {
//   console.log("P3 Médio");
// } else {

//   console.log("P4 Baixo");
// }

// Nota c/ Bonus

// let n1 = Number(prompt("Nota 1:"));
// let n2 = Number(prompt("Nota 2:"));
// let freq = Number(prompt("Frequência (%):"));

// if (freq < 75) {
//   console.log("Reprovado direto por falta.");
// } else {
//   let media = (n1 + n2) / 2;
//   if (freq > 90) {
//     media = Math.min(10, media + 0.5);
//   }

//   if (media >= 6) {
//     console.log(`Aprovado com média ${media.toFixed(1)}`);
//   } else {
//     console.log(`Reprovado com média ${media.toFixed(1)}`);
//   }
// }

// BLOCO 3 switch

let placa = Number(prompt("Último dígito da placa (0 a 9):"));
let dia = prompt("Dia da semana (segunda, terca, quarta, quinta, sexta):").toLowerCase();
let hora = Number(prompt("Hora atual (0 a 23):"));

let horarioRestrito = (hora >= 7 && hora < 10) || (hora >= 17 && hora < 20);
let bloqueado = false;

if (horarioRestrito) {
  switch (dia) {
    case "segunda":
      if (placa === 1 || placa === 2) bloqueado = true;
      break;
    
    case "terça":
      if (placa === 3 || placa === 4) bloqueado = true;
      break;
    case "quarta":
      if (placa === 5 || placa === 6) bloqueado = true;
      break;
    case "quinta":
      if (placa === 7 || placa === 8) bloqueado = true;
      break;
    case "sexta":
      if (placa === 9 || placa === 0) bloqueado = true;
      break;
  }
}

if (bloqueado) {
  console.log("Carro NÃO pode circular (rodízio ativo).");
} else {
  console.log("Carro PODE circular normalmente.");
}