// Array com 20 elementos 
let arcanos = [
    "louco", 
    "mago", 
    "sacerdotiza", 
    "imperatriz", 
    "imperador", 
    "papa", 
    "amantes", 
    "carro", 
    "forca", 
    "eremita", 
    "roda_da_fortuna", 
    "justica", 
    "pendurado", 
    "morte", 
    "temperanca", 
    "diabo", 
    "torre", 
    "estrela", 
    "lua", 
    "sol"]

    // A) Qual elemento está na posição 0, 7, 11, 15, 18 e 20
    let elementos = [arcanos[0], arcanos[7], arcanos[11], arcanos[15], arcanos[18], arcanos[20]]
console.log("Os elementos são:", elementos)

// B) Qual elemento está na penúltima e última posição?
let penultimo = arcanos[arcanos.length - 2]
console.log("O elemento na penúltima posição é:", penultimo)

let ultimo = arcanos[arcanos.length - 1]
console.log("O elemento na última posição é:", ultimo)

// C) Quantos elementos tem no array?
let quantidade = arcanos.length
console.log("A quantidade de elementos é:", quantidade)

// D) Adicione um elemento no array
arcanos.push("julgamento")
console.log(arcanos)

// E) Imprima o array
for (let i = 0; i < arcanos.length; i++) {console.log(arcanos [i])}