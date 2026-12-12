//BLOCA 4 for
// Agenda de horário

for (let h = 8; h <= 12; h++) {
    for (let m = 0; m < 60; m+= 15) {

        if (h === 12 && m > 0) break; //para as 12h

        let horaFormatada = String(h).padStart(2, "0");
        let minFormatado = String(m).padStart(2, "0");

        console.log(`${horaFormatada}: ${minFormatado}`);
        
    } 
    
}

// Escada de blocos

// let n = Number(prompt("Altura da escada:"));

// for (let i = 1; i <= n; i++) {
//     let linha = "";
//     for (let espacos = 1; espacos <= n - i; espacos++) {
//         linha += " ";   
//     }
//     for (let blocos = 1; blocos <= n - i; blocos++) {
//         linha += " ";
  
//     }
//     console.log(linha);
    
// }

// Palídromo

let palavra = prompt("Digite uma palavra:").toLowerCase();
let invertida = "";

for (let i = palavra.length - 1; i >= 0; i--) {
  invertida += palavra[i];
}

if (palavra === invertida) {
  console.log(`"${palavra}" é um palíndromo!`);
} else {
  console.log(`"${palavra}" NÃO é um palíndromo (invertida: ${invertida}).`);
}

// poupanÇa programada

// let deposito = Number(prompt("Depósito mensal (R$):"));
//  let meses = Number(prompt("Quantidade de meses:"));
//  let saldo = 0;
// let totalRendido = 0;

// for (let mes = 1; mes <= meses; mes++) {
//   saldo += deposito;
 
//   let rendimento = saldo * 0.005;
//   saldo += rendimento;
//   totalRendido += rendimento;
//   console.log(`Mês ${mes}: R$ ${saldo.toFixed(2)}`);
// }
// console.log(`Total rendido no final: R$ ${totalRendido.toFixed(2)}`);

// Apuração das eleições 

let qtdVotos = Number(prompt("Quantidade de votos:"));
let c1 = 0, c2 = 0, c3 = 0, nulos = 0;

for (let i = 1; i <= qtdVotos; i++) {
  let voto = Number(prompt(`Voto ${i} (1, 2, 3 ou 0 para nulo):`));
  if (voto === 1) c1++;
  
  else if (voto === 2) c2++;
  
  else if (voto === 3) c3++;
 
  else nulos++;
}

    console.log(`Candidato 1: ${c1} | Candidato 2: ${c2} | Candidato 3: ${c3} | Nulos: ${nulos}`);

if (c1 > c2 && c1 > c3) console.log("Vencedor: Candidato 1");

    else if (c2 > c1 && c2 > c3) console.log("Vencedor: Candidato 2");

    else if (c3 > c1 && c3 > c2) console.log("Vencedor: Candidato 3");

else console.log("Houve empate!");
