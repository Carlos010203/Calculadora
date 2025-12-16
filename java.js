const prompt = require('prompt-sync')();

// Saudação
let nome = prompt("Digite seu nome: ");
console.log("Olá, " + nome + "! Seja bem-vindo!");

// Soma de dois números
let numero1 = Number(prompt("Digite o primeiro número: "));
let numero2 = Number(prompt("Digite o segundo número: "));
console.log("A soma dos números é: " + (numero1 + numero2));

// Par ou ímpar
let numero = Number(prompt("Digite um número: "));
if (numero % 2 === 0) {
    console.log("O número " + numero + " é par.");
} else {
    console.log("O número " + numero + " é ímpar.");
}

// Contagem de 1 a 10
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// Calculadora simples
let n1 = Number(prompt("Digite o primeiro número: "));
let n2 = Number(prompt("Digite o segundo número: "));
let operacao = prompt("Escolha a operação (+, -, *, /): ");
let resultado;

switch (operacao) {
    case "+":
        resultado = n1 + n2;
        break;
    case "-":
        resultado = n1 - n2;
        break;
    case "*":
        resultado = n1 * n2;
        break;
    case "/":
        resultado = n1 / n2;
        break;
    default:
        console.log("Operação inválida!");
}

if (resultado !== undefined) {
    console.log("O resultado é: " + resultado);
}