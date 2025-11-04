import redline from 'readline-sync'

let primeiroNumero;
let segundoNumero;

primeiroNumero = redline.questionInt("Digite o primeiro número do intervalo: ")
segundoNumero = redline.questionInt("Digite o segundo número do intervalo: ")

if(primeiroNumero >= segundoNumero){
    console.log("Intervalo inválido")
} else {
    console.log(`No intervalo entre ${primeiroNumero} e ${segundoNumero}: `)
    for(let i = primeiroNumero; i <= segundoNumero; i++){
        if(i % 3 === 0 && i % 5 === 0){
            console.log(`${i} é multiplo de 3 e 5`)
        }
    }
}