const produto = {
 nome: "Notebook",
 preco: 3000
}

const produtoAlterado = {
    ...produto, 
    preco: 3500
}

console.log(produtoAlterado);