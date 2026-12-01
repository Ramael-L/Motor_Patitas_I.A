// Ejecutar APARTE: node pruebas/medir-cola.js
// Los tiempos son reales y pueden cambiar según el computador.
const Cola = require("../src/Cola.js");
const N = 100000;
const turnos = [];

for (let i = 0; i < N; i++) {
    turnos.push({ mascota: "Mascota " + i, tutor: "Tutor", horaLlegada: "8:00", motivo: "Control" });
}

const cola = new Cola();
console.time("Cola: encolar 100000");
for (const turno of turnos) {
    cola.encolar(turno);
}
console.timeEnd("Cola: encolar 100000");

console.time("Cola: desencolar 100000");
while (!cola.estaVacia()) {
    cola.desencolar();
}
console.timeEnd("Cola: desencolar 100000");

const arreglo = [];
console.time("Arreglo: push 100000");
for (const turno of turnos) {
    arreglo.push(turno);
}
console.timeEnd("Arreglo: push 100000");

console.time("Arreglo: shift 100000");
while (arreglo.length > 0) {
    arreglo.shift();
}
console.timeEnd("Arreglo: shift 100000");
