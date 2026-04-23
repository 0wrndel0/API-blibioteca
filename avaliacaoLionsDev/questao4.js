let nome = "wendel"
let somaVogal = 0;
for (let i = 0; i < nome.length; i++) {
    if (
        nome[i] === "a" ||
        nome[i] === "e" ||
        nome[i] === "i" ||
        nome[i] === "o" ||
        nome[i] === "u"
    ) {
        somaVogal++
    }
}

console.log(somaVogal);
