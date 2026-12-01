const assert = require("node:assert/strict");
const { simularManana } = require("../src/simulacion.js");
const registros = simularManana();
assert.deepEqual(registros.map(r => r.mascota), ["Toby", "Luna", "Kira", "Rocky", "Max", "Simón", "Nala"]);
assert.ok(registros.every(r => r.espera >= 0));
console.log("MiniReto 6: OK");
