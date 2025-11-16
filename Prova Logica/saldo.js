let clientes = ["joão", "maria", "pedro", "ana"];
let saldos = [150.75, 0.00, -35.20, 980.10];

let busca = prompt("Digite o nome do cliente:").toLowerCase();
let indice = clientes.indexOf(busca);

if (indice !== -1) {
  console.log("Saldo do cliente:", saldos[indice]);
} else {
  console.log("Cliente não encontrado.");
}
