const prompt = require('prompt-sync')()


//EXERCICIO 1 - Peça ao usuário um número e exiba sua tabuada completa (de 1 a 10) usando um laço for. 
// Em seguida, pergunte se ele deseja ver outra tabuada e repita enquanto a resposta for "sim".  

// let resposta

// do {
    
//     let numero = Number(prompt('Digite um número para saber a tabuada completa: '))
    
//     for (let i = 1; i <= 10; i++) {
//         let resultado = numero * i
//         console.log(`${numero} x ${i} = ${resultado}`)
//     }
    
//     resposta = prompt('Você deseja ver outra tabuada?')

// } while (resposta === 'sim')

// console.log('Obrigada por usar meu sistema!')

//EXERCICIO 2 - Leia um número inteiro positivo e, usando um laço while, calcule e exiba quantos dígitos ele possui. Trate o caso do número zero (que possui 1 dígito). 

// let numero = parseInt(prompt('Digite um número:'))
// let digitos = 0

// if (numero === 0) {
//     digitos = 1
// }

// while (numero > 0) {
//     numero = Math.floor(numero / 10)
//     digitos++ 
// }

// console.log(`O numero tem ${digitos} digitos`)

//EXERCICIO 3 - Peça ao usuário quantos termos da sequência de Fibonacci deseja ver e exiba-os usando um laço for. Exemplo: 1, 1, 2, 3, 5, 8, 13…  

// let termos = Number(prompt('Quantos termos da sequência Fibonacci você deseja ver?'))

// let a = 1 
// let b = 1

// console.log(a)
// console.log(b)

// for (let i = 3; i <= termos; i++){
//     let proximo = a + b
//     console.log(proximo)

//     a = b 
//     b = proximo
// }

//EXERCICIO 4 - Defina uma senha fixa no código. Peça ao usuário que a digite e, usando um laço do .while, permita no máximo 3 tentativas. 
// Exiba se ele acertou ou se esgotou as tentativas.  

// let senha = 123;
// let tentativas = 0;
// let chute;

// console.log("Dica! A senha tem 3 números")

// do {
//     chute = Number(prompt("Chute a senha: "))
//     tentativas++

//     let mensagem = chute === senha ? "Acertou!" : `Errou! Tente novamente, você tem apenas ${3 - tentativas} tentativas`
//     console.log(mensagem)

//     if (chute == senha) {
//         break;
//     }

// } while (chute !== senha && tentativas < 3)

// if (chute !== senha) {
//     console.log("Você esgotou suas tentativas! Acesso bloqueado.")
// }

//EXERCICIO 5 - Leia um número N e exiba todos os números primos entre 2 e N usando laços aninhados (for dentro de for). 
// Exiba também a quantidade total de primos encontrados. 

// let numeroN = Number(prompt('Digite um número: '))
// let contadorPrimos = 0;

// if (numeroN === 1) {
//     console.log("Não é um número primo!")
// }

// for (let i = 2; i <= numeroN; i++ ) {
//     let primo = true;

//     for (let j = 2; j < i; j++){
//         if (i % j === 0) {
//             primo = false;
//             break
//         }
//     }
//     if (primo) {
//         console.log(`${i} é um número primo`)
//         contadorPrimos++
//     }
// }

// console.log(`Quantidade total de números primos encontados foi de: ${contadorPrimos}`)

//EXERCICIO 6 - Crie um array e leia via laço o nome e a nota de 5 alunos. Ao final, exiba: a média da turma, o nome do aluno com maior nota e o nome do aluno com menor nota. 
//Não use funções prontas como Math.max().

// let nomes = []
// let notas = []
// let somaNotas = 0

// let maiorNota = -1
// let menorNota = 11
// let nomeMaior = ""
// let nomeMenor = "" 

// for (let i = 0; i < 5; i++) {
//     console.log(`O Aluno ${i + 1}`)
//     let nome = prompt('Digite o nome do aluno: ')
//     let nota = parseFloat(prompt('Digite a nota do aluno: '))

//     nomes.push(nome)
//     notas.push(nota)

//     somaNotas += nota

//     if (nota > maiorNota) {
//         maiorNota = nota
//         nomeMaior = nome
//     }

//     if (nota < menorNota) {
//         menorNota = nota
//         nomeMenor = nome
//     }
// }

// let mediaTurma = somaNotas / 5

// console.log(`A média da turma foi de ${mediaTurma.toFixed(2)}, o aluno com maior nota foi ${nomeMaior} com ${maiorNota} 
//             e o aluno com a menor nota foi ${nomeMenor} com ${menorNota}`)


//EXERCICIO 7 - Simule um carrinho de compras: leia nomes e preços de produtos em um laço até o usuário digitar "sair". Armazene em arrays. 
// Ao final, liste todos os itens, exiba o subtotal, aplique 10% de desconto se houver mais de 3 itens e mostre o total a pagar. 

// let precoProduto = []
// let nomeProdutos = []
// let subtotal = 0


// while (true) {
//     let nome = prompt('Qual o nome do produto que você deseja adicionar? Ou digite "sair" para finalizar')

//     if (nome === "sair") {
//         console.log("Obrigada por usar nosso sistema!")
//         break
//     }

//     let preco = Number(prompt(`Qual o preço do produto ${nome}?`))

//     nomeProdutos.push(nome)
//     precoProduto.push(preco)

//     subtotal += preco

//     console.log("----------------------------SEUS ITENS NO CARRINHO --------------------------------")
//     console.log(`${nomeProdutos } e o total é de R$${subtotal.toFixed(2)} reais`)
// }

// let desconto = 0

// if (nomeProdutos.length > 3 ) {
//     desconto = subtotal * 0.10
// }

// let totalPagar = subtotal - desconto

// console.log("\n==================== RESUMO DA COMPRA ====================")
// console.log(`Subtotal: R$ ${subtotal.toFixed(2)}`)

// if (desconto > 0) {
//     console.log(`A sua compra recebeu 10% de desconto! (Economia de R$ ${desconto.toFixed(2)})`)
// } else {
//     console.log("Sua compra não atingiu a quantidade mínima para receber desconto.")
// }

// console.log(`Total a pagar: R$ ${totalPagar.toFixed(2)}`)

//EXERCICIO 8 - Leia uma palavra, armazene seus caracteres em um array e, percorrendo-o de trás para frente com um laço for, monte a palavra invertida. Exiba a palavra 
// original, a invertida e informe se ela é um palíndromo. 

// let palavraOriginal = prompt('Digite uma palavra: ')
// let palavraMinuscula = palavraOriginal.toLowerCase()
// let caracteres = palavraMinuscula.split('')
// let palavraInvertida = ''

// for (i = caracteres.length -1; i >= 0; i--) {
//     palavraInvertida += caracteres[i]
// }

// console.log(`A palavra original é: ${palavraOriginal}`)
// console.log(`A palavra invertida é: ${palavraInvertida}`)

// if (palavraMinuscula === palavraInvertida) {
//     console.log("Essa palavra é um palíndromo!")
// } else {
//     console.log("Essa palavra NÃO é um palíndromo!")
// }

//EXERCICIO 9 - Sorteie um número entre 1 e 100 com Math.random(). Usando um laço do .while, peça ao usuário para adivinhar; a cada tentativa, diga se o número é maior ou 
// menor. Registre as tentativas em um array e, ao acertar, exiba o histórico e quantas tentativas foram necessárias.  
// const numeroSecreto = Math.floor(Math.random() * 100) + 1

// let historicoTentativa = []
// let chute

// console.log("====== JOGO DA ADIVINHAÇÃO ======")
// console.log("Adivinhe o número sorteado!")

// do {
//    chute = Number(prompt('Qual é o seu palpite?'))

//     historicoTentativa.push(chute)

//     if (chute > numeroSecreto) {
//        console.log("O número secreto é MENOR!")
//     } else if (chute < numeroSecreto) {
//         console.log("O número secreto é MAIOR!")
//     } else {
//          console.log(`Parabéns! Você adivinhou o número secreto com ${historicoTentativa.length} tentativas`)
//     }

// } while (chute !== numeroSecreto)

//EXERCICIO 10 - Crie uma matriz 3×4 (3 alunos, 4 notas cada). Leia os valores via laços aninhados. Calcule e exiba a média de cada aluno, a média geral da turma e qual 
// aluno teve o melhor desempenho. 

let notasAlunos = []
let somaGeral = 0

let melhorMedia = -1 
let melhorAlunoId = 0

for (let i = 0; i < 3; i++) {

    let notasDesteAluno = []
    let somaNotasAluno = 0

    for (let j = 0; j < 4; j++) {
        let nota = Number(prompt(`Digite a ${j + 1}ª nota: `))
        
        notasDesteAluno.push(nota)
        
        somaNotasAluno += nota
        somaGeral += nota
    }

    notasAlunos.push(notasDesteAluno)

    let mediaAluno = somaNotasAluno / 4
    console.log(`Média do Aluno ${i + 1}: ${mediaAluno.toFixed(2)}`)

    if (mediaAluno > melhorMedia) {
        melhorMedia = mediaAluno
        melhorAlunoId = i + 1
    }
}

let mediaGeral = somaGeral / 12

console.log("\n================ RESULTADO FINAL ================")
console.log(`Média Geral da Turma: ${mediaGeral.toFixed(2)}`)
console.log(`Melhor Desempenho: Aluno ${melhorAlunoId} com média ${melhorMedia.toFixed(2)}`)