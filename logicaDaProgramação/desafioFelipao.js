//# 1️⃣ Desafio Classificador de nível de Herói

//**O Que deve ser utilizado**

//- Variáveis
//- Operadores
//- Laços de repetição
//- Estruturas de decisões

//## Objetivo

//Crie uma variável para armazenar o nome e a quantidade de experiência (XP) de um herói, depois utilize uma estrutura de decisão para apresentar alguma das mensagens abaixo:

//Se XP for menor do que 1.000 = Ferro
//Se XP for entre 1.001 e 2.000 = Bronze
//Se XP for entre 2.001 e 5.000 = Prata
//Se XP for entre 5.001 e 7.000 = Ouro
//Se XP for entre 7.001 e 8.000 = Platina
//Se XP for entre 8.001 e 9.000 = Ascendente
//Se XP for entre 9.001 e 10.000= Imortal
//Se XP for maior ou igual a 10.001 = Radiante

//## Saída

//Ao final deve se exibir uma mensagem:
//"O Herói de nome **{nome}** está no nível de **{nivel}**"

//Com base no meu projeto da faculdade, "Janelas para o Mundo", irei fazer o sistema de rankig da plataforma gamificada.

//Variaveis
let nomeDoAluno = ['guilherme', 'patrick', 'pedro', 'monfredo'];
let xpDoAluno = 10000
let nivelDoAluno = ""
let timeVeiga = [
  ['guilherme', 'H', 'Fullstack'],
  ['patrick', 'M', 'Ciber'],
  ['pedro', 'H', 'Back'],
  ['monfredo', 'M', 'Back'],
];

switch (xpDoAluno) {
  case  1000:
    nivelDoAluno = "Ferro"
    console.log("O Aluno " + nomeDoAluno[0] + " está no nível de " + nivelDoAluno + " na sua jornada de aprendizado de " + timeVeiga[0][2] + ".")
    break
  
  case  1001 && xpDoAluno <= 2000:
    nivelDoAluno = "Bronze"
    console.log("O Aluno " + nomeDoAluno[0] + " está no nível de " + nivelDoAluno + " na sua jornada de aprendizado de " + timeVeiga[0][2] + ".")
    break

  case  2001 && xpDoAluno <= 5000:
    nivelDoAluno = "Prata"
    console.log("O Aluno " + nomeDoAluno[4] + " está no nível de " + nivelDoAluno + " na sua jornada de aprendizado de " + timeVeiga[4][2] + ".")
    break

  case  5001 && xpDoAluno <= 7000:
    nivelDoAluno = "Ouro"
    console.log("O Aluno " + nomeDoAluno[4] + " está no nível de " + nivelDoAluno + " na sua jornada de aprendizado de " + timeVeiga[4][2] + ".")
    break

  case  7001 && xpDoAluno <= 8000:
    nivelDoAluno = "Platina"
    console.log("O Aluno " + nomeDoAluno[3] + " está no nível de " + nivelDoAluno + " na sua jornada de aprendizado de " + timeVeiga[3][2] + ".")
    break

  case  8001 && xpDoAluno <= 9000:
    nivelDoAluno = "Ascendente"
    console.log("O Aluno " + nomeDoAluno[3] + " está no nível de " + nivelDoAluno + " na sua jornada de aprendizado de " + timeVeiga[3][2] + ".")
    break

  case  9001 && xpDoAluno <= 10000:
    nivelDoAluno = "Imortal"
    console.log("O Aluno " + nomeDoAluno[2] + " está no nível de " + nivelDoAluno + " na sua jornada de aprendizado de " + timeVeiga[2][2] + ".")
    break

  default:
    nivelDoAluno = "Radiante"
    console.log("O Aluno " + nomeDoAluno[2] + " está no nível de " + nivelDoAluno + " na sua jornada de aprendizado de " + timeVeiga[2][2] + ".")

}