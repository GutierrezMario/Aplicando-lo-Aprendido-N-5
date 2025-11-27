const logic = require("logicjs");
const { lvar, eq, or, and, run } = logic;

// VARIABLES LÓGICAS
const heroe = lvar("heroe");
const aliado = lvar("aliado");
const enemigo = lvar("enemigo");

// RELACIÓN DE ALIADOS
function esAliado(x, y) {
  return or(
    and(eq(x, "Batman"), eq(y, "Robin")),
    and(eq(x, "Iron Man"), eq(y, "Spider-Man")),
    and(eq(x, "Wonder Woman"), eq(y, "Superman"))
  );
}

// RELACIÓN DE ENEMIGOS
function esEnemigo(x, y) {
  return or(
    and(eq(x, "Batman"), eq(y, "Joker")),
    and(eq(x, "Spider-Man"), eq(y, "Green Goblin")),
    and(eq(x, "Superman"), eq(y, "Lex Luthor"))
  );
}

// RELACIÓN DE MENTORES
function esMentor(x, y) {
  return or(
    and(eq(x, "Batman"), eq(y, "Robin")),
    and(eq(x, "Iron Man"), eq(y, "Spider-Man"))
  );
}

// CONSULTAS (usar run(goal, variable|array))
console.log("Aliados de Batman:");
console.log(run(esAliado("Batman", aliado), aliado));

console.log("Enemigos de Superman:");
console.log(run(esEnemigo("Superman", enemigo), enemigo));

console.log("Mentor de Spider-Man:");
console.log(run(esMentor(heroe, "Spider-Man"), heroe));

console.log("Todos los pares héroe-aliado:");
console.log(run(esAliado(heroe, aliado), [heroe, aliado]));