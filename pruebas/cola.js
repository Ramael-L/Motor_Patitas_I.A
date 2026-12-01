const assert = require("node:assert/strict");
const Cola = require("../src/Cola.js");

const turnos = [
    { mascota: "Lola", tutor: "Ana", horaLlegada: "8:00", motivo: "Vacuna" },
    { mascota: "Toby", tutor: "Luis", horaLlegada: "8:05", motivo: "Control" },
    { mascota: "Mía", tutor: "Sara", horaLlegada: "8:10", motivo: "Revisión" },
    { mascota: "Max", tutor: "Juan", horaLlegada: "8:15", motivo: "Consulta" },
    { mascota: "Luna", tutor: "Eva", horaLlegada: "8:20", motivo: "Urgencia" }
];

const cola = new Cola();
assert.equal(cola.desencolar(), null);
assert.equal(cola.verFrente(), null);

for (const turno of turnos) {
    cola.encolar(turno);
}
assert.equal(cola.tamanio(), 5);
assert.equal(cola.verFrente(), turnos[0]);

const salidas = [];
while (!cola.estaVacia()) {
    salidas.push(cola.desencolar().mascota);
}
assert.deepEqual(salidas, ["Lola", "Toby", "Mía", "Max", "Luna"]);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);
assert.equal(cola.tamanio(), 0);
assert.equal(cola.desencolar(), null);

console.log("FIFO de cinco turnos:", salidas.join(" -> "));
console.log("Cola vacía: OK");
