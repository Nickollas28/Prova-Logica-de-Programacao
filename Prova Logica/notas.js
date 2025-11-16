function media(obj) {
  return (obj.nota_4 + obj.nota_6) / 2;
}

let alunos = [
  { nome: "Lucas", modulo: 1, nota_4: 8, nota_6: 7 },
  { nome: "Ana", modulo: 1, nota_4: 5, nota_6: 6 },
  { nome: "João", modulo: 1, nota_4: 9, nota_6: 8 },
  { nome: "Clara", modulo: 1, nota_4: 4, nota_6: 5 },
  { nome: "Marcos", modulo: 1, nota_4: 7, nota_6: 8 }
];

for (let aluno of alunos) {
  let m = media(aluno);
  let status = m >= 6 ? "aprovado" : "reprovado";
  console.log(`${aluno.nome} — Média: ${m} — ${status}`);
}
