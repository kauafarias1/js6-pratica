import redline from 'readline-sync'

let digiteNumero;
let soma = 0;


do{
    digiteNumero = redline.questionFloat("Digite um número: ");
    
    if(digiteNumero > 0){
        soma += digiteNumero;
    }


}while(digiteNumero !== 0 );

    console.log(`a soma dos numeros positivos é ${soma}`);