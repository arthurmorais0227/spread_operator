const aluno = {
 nome: "Lucas",
 idade: 17
}

const alunoAtualizado = {
    curso: "Desenvolvimento de Sistemas", ...aluno
}

console.log(alunoAtualizado);