const assert = require("node:assert/strict");
const Recepcion = require("../src/Recepcion.js");
const { simularManana } = require("../src/simulacion.js");

const recepcion = new Recepcion();
assert.equal(recepcion.llamarSiguiente(), null);
recepcion.registrarLlegada({ mascota: "Max", tipo: "General" });
recepcion.registrarLlegada({ mascota: "Luna", tipo: "Urgencia" });
assert.equal(recepcion.llamarSiguiente().mascota, "Luna");
assert.equal(recepcion.llamarSiguiente().mascota, "Max");
assert.equal(recepcion.llamarSiguiente(), null);

const simulacion = simularManana();
assert.deepEqual(simulacion.resultados.map((fila) => fila.mascota),
    ["Toby", "Luna", "Kira", "Rocky", "Max", "Simón", "Nala"]);
assert.deepEqual(simulacion.resultados.map((fila) => fila.espera), [0, 10, 15, 0, 75, 80, 80]);
assert.equal(simulacion.promedioUrgencias, 25 / 3);
assert.equal(simulacion.promedioGenerales, 235 / 4);
assert.equal(simulacion.llamadaVacia, null);
assert.equal(simulacion.errorCorregido, true);
assert.equal(simulacion.registro.listarMascotas().length, 7);
console.log("Prioridad, horas, siete historiales y promedios: OK");
