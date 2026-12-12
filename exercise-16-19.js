// Status HTTP

// let codigo = Number(prompt("Digite p código de status HTTP:"));

// switch (codigo) {
//     case 200: console.log("200 - OK");
        
//         break;
//     case 201: console.log("201 - Created");
        
//         break;
//     case 301: console.log("301 - Moved Permanently");
        
//         break;
//     case 400: console.log("400 - Bad Request");
        
//         break; 
//     case 401: console.log("401 - Unauthorized");
        
//         break;
//     case 404: console.log("404 - Not Found");
        
//         break;
//     case 500: console.log("500 - Internal Server Error");
        
//         break;                     
//     default:
//         if (codigo >= 200 && codigo < 300) {
//             console.log("Categoria 2xx: Sucesso"); 
//         } else if (codigo >= 400 && codigo < 500) {
//             console.log("Categoria 4xx: Erro do cliente");
//         } else if (codigo >= 500 && codigo < 600) {
//             console.log("Catergoria 5xx: Erro do servidor");
//         } else {
//             console.log("Código desconhecido!")
//         }
        
// }

// Rastreio de Delivery

let entrada = prompt("Status do pedido (P, A, S, E, C):");
let Status = entrada ? entrada.trim().toUpperCase() : "";

switch (Status) {
  case "P":
    console.log("Status: Pendente");
    break;
  case "A":
    console.log("Status: Aceito");
    break;
  case "S":
    console.log("Status: Saiu para entrega");
    break;
  case "E":
    console.log("Status: Entregue");
    break;
  case "C":
    console.log("Status: Cancelado");
    break;
  default:
    console.log("Status inválido");
}

switch (Status) {
  case "P":
  case "A":
    console.log("O pedido ainda PODE ser cancelado.");
    break;
  case "S":
  case "E":
  case "C":
    console.log("O pedido NÃO pode mais ser cancelado.");
    break;
  default:
    console.log("Cancelamento não verificado: digite apenas P, A, S, E ou C.");
}

// Casa de Câmbio

// let reais = Number(prompt("Valor em Reais (R$)"));
// let moeda = prompt("Moeda destido (USD, EUR, ARS, JPY):").toUpperCase();

// let valorLiq = reais * 0.98; // taxa 2%
// let cotacao = 0;

// switch (moeda) {
//     case "USD": cotacao = 5.50;       
//         break;
//     case "EUR": cotacao = 6.00;       
//         break;
//     case "ARS": cotacao = 0.0055;       
//         break;
//     case "JPY": cotacao = 0.036;       
//         break;

//     default:
//         console.log("Moeda inválida!!");}
    
// if (cotacao > 0) {
//     let convertido = valorLiq / cotacao;
//     console.log(`Você recebe: ${convertido.toFixed(2)} ${moeda}`); 

// }

// Conta de Luz 

let kwh = Number(prompt("Consumo em kWh:"));
let bandeira = prompt("Bandeira(verde, amarela, vermelha1, vermelha2):").toLowerCase();
let tarifa = 0.80;

switch (bandeira) {
    case "verde":
        break;
    case "amarela":
        tarifa += 0.02;
        break;
    case "vermelha1":
        tarifa += 0.04;
        break;
    case "vermelha2":
        tarifa += 0.08;
        break;
    default:
        console.log("Bandeja inválida, calculando com verde.");

}
let total = kwh * tarifa;
console.log(`Total da conta de luz: R$ ${total.toFixed(2)}`);

