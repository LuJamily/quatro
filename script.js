const prompt = require('prompt-sync')();

function soma (a, b){

    return a + b
}

function divisao (a, b){

    return a / b
}
 function multipicacao (a , b){

    return a * b
 }

 function subtrair (a , b){

    return a - b 
 }

 let Num1 = Number(prompt("Digite o primeiro número"));
 let Num2 = Number(prompt("Digite o segundo número"));

 console.log("Soma = ", soma(Num1, Num2))
 console.log("Divisão = ", divisao(Num1, Num2))
 console.log("multiplicaco = ", multipicacao(Num1,Num2))
 console.log("subtrair = ", subtrair(Num1, Num2)) 