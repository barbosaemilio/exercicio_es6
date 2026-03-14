// Array de objetos com nome e nota dos alunos
const alunos = [
  { nome: "Ana Silva", nota: 8.5 },
  { nome: "João Santos", nota: 7.0 },
  { nome: "Maria Oliveira", nota: 9.2 },
  { nome: "Pedro Costa", nota: 5.8 },
  { nome: "Carla Souza", nota: 6.5 },
  { nome: "Emilio Barbosa", nota: 8.0 },
  { nome: "Beatriz Lima", nota: 4.5 },
  { nome: "Camila Gomes", nota: 7.5 },
  { nome: "Julia Maria ", nota: 6.0 },
  { nome: "Marcos Ribeiro", nota: 8.7 }
];

// Função que retorna alunos com nota maior ou igual a 6
const filtrarAlunosAprovados = (listaAlunos) => {
  return listaAlunos.filter(aluno => aluno.nota >= 6);
};

// Utilizando a função
const alunosAprovados = filtrarAlunosAprovados(alunos);

// Exibindo resultados
console.log("=== Todos os alunos ===");
alunos.forEach(aluno => {
  console.log(`${aluno.nome}: ${aluno.nota}`);
});

console.log("\n=== Alunos com nota >= 6 (aprovados) ===");
alunosAprovados.forEach(aluno => {
  console.log(`${aluno.nome}: ${aluno.nota}`);
});

// Exibindo estatísticas
console.log(`\nTotal de alunos: ${alunos.length}`);
console.log(`Alunos aprovados: ${alunosAprovados.length}`);
console.log(`Alunos reprovados: ${alunos.length - alunosAprovados.length}`);