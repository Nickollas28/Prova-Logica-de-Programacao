let sanduiche = prompt("Digite o nome do sanduíche:");
let acompanhamentos = [];
let valor = 0;
let entrada;

for (let i = 0; i < 5; i++) {
  entrada = prompt("Digite um acompanhamento (ou 'concluir'):");

  if (entrada.toLowerCase() === "concluir") break;

  acompanhamentos.push(entrada);
  valor += 2;
}

console.log("Sanduíche: " + sanduiche);
console.log("Acompanhamentos: " + acompanhamentos.join(", "));
console.log("Total a pagar: R$ " + valor.toFixed(2));
