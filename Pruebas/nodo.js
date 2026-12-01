const Nodo = require("../src/Nodo.js");

// MiniReto 1: tres atenciones de Lola.
const atencion1 = new Nodo({
    fecha: "02/02",
    motivo: "Vacunación",
    veterinario: "Dra. Ríos",
    costo: 85000
});

const atencion2 = new Nodo({
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
});

const atencion3 = new Nodo({
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
});

atencion1.siguiente = atencion2;
atencion2.siguiente = atencion3;
const cabeza = atencion1;

console.log("ATENCIONES DE LOLA:");
let actual = cabeza;

while (actual !== null) {
    console.log(actual.dato);
    actual = actual.siguiente;
}

let costoTotal = 0;
let actualCosto = cabeza;

while (actualCosto !== null) {
    costoTotal += actualCosto.dato.costo;
    actualCosto = actualCosto.siguiente;
}

console.log("Costo total:", costoTotal);

// Rompemos el enlace solo DESPUÉS de imprimir y sumar.
atencion1.siguiente = null;
console.log("DESPUÉS DE ROMPER EL ENLACE:");
let actualRoto = cabeza;

while (actualRoto !== null) {
    console.log(actualRoto.dato);
    actualRoto = actualRoto.siguiente;
}
