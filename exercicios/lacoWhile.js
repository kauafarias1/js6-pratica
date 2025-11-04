import redline from 'readline-sync'

let menorQue21 = 0;
let maiorQue50 = 0;

while(true){
    let idade = redline.questionInt("Digite uma idade ou -1 para sair: ")

if(idade < 0){
    break;
}

if(idade < 21){
    menorQue21++
} else if(idade > 50){
    maiorQue50++
}

}

console.log(`Total de pessoas menores de 21: ${menorQue21}`)
console.log(`Total de pessoas menores de 50: ${maiorQue50}`)