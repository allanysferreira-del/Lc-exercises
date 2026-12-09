//Comparações if, else, e else if

//-Etanol ou gasolina
let etanol = Number(prompt("Preço do etanol (R$):"));
let gasolina = Number(prompt("Preço da gasolina (R$):"));

let proporcao = etanol / gasolina;
let percentual = proporcao * 100;

if (proporcao <= 0.70) {
    console.log(`Abasteça com etanol (custa ${percentual.toFixed(1)}% do valor da gasolina).`);
} else {
    console.log(`Abasteça com gasolina (etanol custa ${percentual.toFixed(1)}% da gasolina, acima dos 70%).`);
}