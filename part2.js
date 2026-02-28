// Crie um objeto 

let livro = {
    nome: "A metamorfose",
    cor: "preto",
    preço: "R$ 40,00",
    estoque: 10
}

// A) Como acessar o nome do livro?
console.log("Nome:", livro.nome)

// B) Como acessar o preço usando colchetes?
console.log("Preço:", livro["preço"])

// C) Atualize estoque para 80
livro.estoque = 80;

// D) Imprima todas as propriedades no console
console.log("Nome:", livro.nome);
console.log("Cor:", livro.cor);
console.log("Preço:", livro.preço);
console.log("Estoque:", livro.estoque);


