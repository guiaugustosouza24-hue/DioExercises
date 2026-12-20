//DESAFIO POKEMON

//Tabela de Pokemons
const hPDosPokemon = ['13/13', '13/13', '25/25', '24/24', '24/24', '15/15', '7/14' ];
const timePokemon = [
{'nome': 'POOCHYENA', 'sexo': 'M', 'hp': hPDosPokemon[0]},
{'nome': 'ZIGZAGOON', 'sexo': 'F', 'hp': hPDosPokemon[1]},
{'nome': 'DRAGONITE', 'sexo': 'M', 'hp': hPDosPokemon[2]},
{'nome': 'DRAGONITE', 'sexo': 'F', 'hp': hPDosPokemon[3]},
{'nome': 'DRAGONITE', 'sexo': 'F', 'hp': hPDosPokemon[4]},
{'nome': 'POOCHYENA', 'sexo': 'F', 'hp': hPDosPokemon[5]},
{'nome': 'HURMPLE', 'sexo': 'M', 'hp': hPDosPokemon[6]}
];

console.log('O integrante ' + timePokemon[1].nome + ' é do sexo ' + timePokemon[1].sexo + ' e tem o HP de ' + timePokemon[1].hp + '.');
console.log('Pokemon ' + timePokemon[1].nome + ' cadastrado com sucesso!');