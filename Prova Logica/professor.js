// ===== Versão WHILE =====
let nomes = "";
let nome = prompt("Digite o nome do aluno (vazio para terminar):");

while (nome !== "") {
  if (nomes === "") nomes = nome;
  else nomes += ", " + nome;

  nome = prompt("Digite o nome do aluno (vazio para terminar):");
}

console.log("Presentes (WHILE): " + nomes);

// ===== Versão DO...WHILE =====
let lista = "";
let aluno;

do {
  aluno = prompt("Digite o nome do aluno (vazio para terminar):");

  if (aluno !== "") {
    if (lista === "") lista = aluno;
    else lista += ", " + aluno;
  }

} while (aluno !== "");

console.log("Presentes (DO...WHILE): " + lista);
