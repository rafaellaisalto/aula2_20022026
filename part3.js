// Crie um array e defina um nome que, contenha pelo menos 10 objetos com: nome, cor, preço e estoque
let livraria = [
    {nome: "A metamorfose", cor: "preto", preço: "R$ 40,00", estoque: 10},
    {nome: "Romeu e Julieta", cor: "rosa", preço: "R$ 25,00", estoque: 13},
    {nome: "Sonho de uma noite de verão", cor: "roxo", preço: "R$ 25,00", estoque: 8},
    {nome: "O lar das crianças peculares", cor: "cinza", preço: "R$ 42,00", estoque: 5},
    {nome: "Clarice Lispector: Todos os Contos", cor: "preto e branco", preço: "R$ 60,00", estoque: 9},
    {nome: "O apanhador no campo de centeio", cor: "vermelho", preço: "R$ 36,00", estoque: 12},
    {nome: "O iluminado", cor: "azul", preço: "R$ 52,00", estoque: 3},
    {nome: "It: A Coisa", cor: "brano", preço: "R$ 71,00", estoque: 11},
    {nome: "O Colecionador", cor: "preto", preço: "R$ 38,00", estoque: 18},
    {nome: "O pequeno príncipe", cor: "verde", preço: "R$ 20,00", estoque: 2},
]

// A) Qual o preço do segundo livro?
console.log("Preço do segundo livro:", livraria[1].preço)

// B) Qual o nome do terceiro livro?
console.log("Nome do terceiro livro:", livraria[2].nome)

// C) Quantos items existem no array?
console.log("Quantidade de livros na livraria:", livraria.length)

// D) Imprima o nome de todos os objetos
for (let i = 0; i < livraria.length; i++) {
    console.log("Nome do livro:", livraria[i].nome)
}

// E) Some o total de estoque dos objetos
let totalestoque = 0;
for (let i = 0; i < livraria.length; i++) {
    totalestoque += livraria[i].estoque;
}

console.log("O estoque total de livros é:", totalestoque);

// F) Qual objeto possui maior estoque?
let maiorestoque = livraria[0];

for (let i = 1; i < livraria.length; i++) {
    if (livraria[i].estoque > maiorestoque.estoque) {
        maiorestoque = livraria[i];
    }
}

console.log("O livro com maior estoque é:", maiorestoque.nome, "com", maiorestoque.estoque, "unidades em estoque.")