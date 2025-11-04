import redline from 'readline-sync'

const vetor = [4,2,5,3,1,6];

console.log("Vetor",vetor);

let numero = redline.questionInt("Digite o número que você deseja encontrar: ")
let posicao = -1;

for(let i = 0; i < vetor.length; i++){
    if(vetor[i] === numero){
        posicao = i;
        break;
    }
}

if(posicao !== -1){
    console.log(`O número ${numero} está localizado na posição: ${posicao}`)
} else{
    console.log(`O número ${numero} não foi encontrado!`)
}