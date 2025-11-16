let alunos = [];
let nomeAluno = prompt("Digite o nome (vazio para terminar):");

while (nomeAluno !== "") {
  alunos.push(nomeAluno);
  nomeAluno = prompt("Digite o nome (vazio para terminar):");
}

console.log("Lista de alunos:", alunos);
