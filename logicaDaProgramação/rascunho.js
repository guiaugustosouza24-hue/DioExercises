//MODULO 001

//constate
const notificacao = 'Mussolmano Diz:';
//saida
console.log('Digite o nome do seu jogador');
//declara varivel
let nickname = 'mohamed';
//concatenação de uma saida com uma varivel
console.log('bem vindo ' + nickname);
//saida
console.log(notificacao + ' tem um novo inimigo dectectado na area');

//Variaveis e Matrizes
let armario = ['guilherme', 'patrick', 'pedro', 'monfredo']; //Contagem sempre começara do zero
armario.shift(); //Remove o primeimro item da fila
armario.pop(); //Remove o ultimo iten da lista
console.log(armario);

let veiga = ['guilhemre', 'patrick', 'pedro', 'monfredo'];
let timeVeiga = [
  ['guilherme', 'H', 'Front'],
  ['patrick', 'M', 'Ciber'],
  ['pedro', 'H', 'Back'],
  ['monfredo', 'M', 'Back'],
];
console.log(veiga);
console.log(
  'O integrante ' +
    timeVeiga[1][0] +
    ' é do sexo ' +
    timeVeiga[1][1] +
    ' está fazendo a função de ' +
    timeVeiga[1][2]
);

//MODULO 002
//Operadores matemáticos
let idade = 30;
console.log('valor de adição ' + idade);

idade = 30 + 6;
console.log('operação de adição ' + idade);

idade = 30 - 4;
console.log('operação de subtração ' + idade);

let codigoDoProduto = 1023;
let codigoExato = codigoDoProduto - 1000;
console.log(codigoExato);

let primeiroNumero = 1023;
let segundoNumero = 1000;
console.log(primeiroNumero - segundoNumero);

let precoProduto = 100.99;
let valorComTaxa = precoProduto * 2;
console.log(valorComTaxa);

let multiplicador = 4;
let multiplicando = 12;
let produto = multiplicador * multiplicando;
console.log('resultado da multiplicação é ' + produto);

multiplicador = 8;
produto = multiplicando * multiplicador;
console.log('logo o novo valor será ' + produto);

let notaDoMercadoFofura = 50;
console.log("Operação de divisão: " + notaDoMercadoFofura / 2);

let calculo = 10%3;
console.log("Operação de módulo: " + calculo);

let contador = 1;
//'++' incremanto
contador++
contador++
//'--' decremnto
contador--
contador--
contador--

console.log(contador)

let contadora = 10
contadora += 5
contadora -= 4
console.log(contadora)

//comparação de valores
let lapis = "10"
console.log(lapis == 10)

//comparação de valores e formato/tipo
let caneta = "10"
console.log(caneta === 10)

// exemplo de comparação de valores e formato/tipo
let cpfJaCadatrado = "12345678900"
let cpfDigitado = "12345678900"

let cpfValido = cpfJaCadatrado === cpfDigitado

console.log("O CPF digitado é existente? " + cpfValido)

// exemplo de comparação de valores diderentes
let CPFPermitido = "222.555.333-02"
let CPFDoUsuario = "222.555.333-01"

let ehBloqueado = CPFDoUsuario !== CPFPermitido

console.log("é um usuario invalido ? " + ehBloqueado)

//AND (&&) 
let idade0 = 18
let possuiAutorizacao = true
let resultado = idade0 >= 18 && possuiAutorizacao === true
console.log("Pode entrar no site? " + resultado)

// AND ( && ) - 100 moedas coletadas E 1 item estrela
let moedasColetadas = 99
let item = "estrela"
let resultado0 = (moedasColetadas >= 100) && (item === "estrela")
console.log(resultado0)

// OU ( || ) - nosso boneco so pode sair se estiver sem chuva OU com guarda chuva
let tempo = 'Sol'
let item0 = 'guarda chuva'
let podeSair = (tempo !== 'chuva')||(item0 === 'guarda chuva')
console.log("Pode sair de casa? " + podeSair)

let tempo0 = "chuva"
let item1 = "guarda chuva"
let podeSair0 = (tempo0 !== "chuva") || (item1 === "guarda chuva")
console.log("nosso personagem pode sair ? " + podeSair0)

//NOT (!!) - nega uma afimalçao
let tempo1 = "chuva"
let horario = 8
let resultado1 = !((tempo1 !== "chuva") && (horario > 6))
console.log(!!resultado1)

//Estruturas Condiocionais

//Trabalhndo com condições de IFESE
//IF
let ehLigado = true
if(ehLigado){  
  console.log("executou comando")
}

//ELSE
let possuiOvos = false
let intensComprados = ""

if(possuiOvos){
intensComprados = "leite"
}
else{
  console.log("passou na sessão de congelados")
  intensComprados = "Lasanha"
}
console.log("Itens comprados: " + intensComprados)

//IF ELSE

let nivelDeFome = 1

if(nivelDeFome ===1){
  console.log("Pouca fome")
}else if(nivelDeFome ===2){
  console.log("Muita fome")
}else{
  console.log("Passando mal de fome")
}

//Introdução a Switch Case
//O que é? é assim como "if" e o "else", uma estrutura de decisão porem mais organizada, muito útil em casos onde há muitas possibilidades
//é possivel ter mais de um "case", um em cima do outro, podendo ter varias possibilidades dentro d eum único "case"
// O que o "break" faz? ele diz ao computador para parara de executar o case, para de executar as opções depois que encontra a correta.
//O que é o "default"? ele diz o sistema que se nenhuma das opções coincidiu com o comando, faça tal, "opção gerérica"
let fruta = "banana" || "morango"
switch (fruta){
  case "laranja":
  console("suco de laranja")
  break
  
  case "banana":
  case "morango":
  console.log("vitamina de banana com morango")
  break

  case "maça":
  console.log("suco de maça")
  break

  default:
  console.log("suco genérico")
}

//Laços de Repetição
// o que é o laço "for"? é utilizado para executar um bloco de código de vvarias vezes, de acordo com uma condição específica

for (let i = 0; i < 4; i++){

  console.log(i)
  console.log("almentando o contador")
}

let pontosDeVida = 0

for(let i = 0; i < 11 ; i++){
  pontosDeVida += 1
  console.log("Tomou poção mágica " + i)
}
console.log(pontosDeVida + " Pontos de Vida Totais")

//while = enquanto
let i = 0

while(i < 3){
  console.log("ola");
  i++
}

//do while = faça enquanto
let contador0 = 3

do {
  console.log("ola");
  contador0++
}while (contador0  < 3)
