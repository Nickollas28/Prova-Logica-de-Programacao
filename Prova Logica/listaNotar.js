let notas = [];
let entrada;

for (let i = 0; i < 5; i++) {
  entrada = Number(prompt("Digite a nota:"));
  notas.push(entrada);
}

console.log("Relatório de notas:", notas);

let maior = Math.max(...notas);
console.log("Maior nota:", maior);

let abaixo = notas.filter(n => n < 7).length;
console.log("Quantidade abaixo da média 7.0:", abaixo);
