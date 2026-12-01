const assert = require("node:assert/strict");
const funciones = require("../src/catalogo.js");

const {
    catalogo, contarServicios, listarCatalogo, profundidad, agregarOftalmologia,
    buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango
} = funciones;

assert.equal(contarServicios(catalogo), 9);
assert.equal(buscarServicio(catalogo, "Cardiología").precio, 130000);
assert.equal(buscarServicio(catalogo, "Triple felina").precio, 85000);
assert.equal(profundidad(catalogo), 3);
assert.deepEqual(rutaDeServicio(catalogo, "Gata"), ["Patitas", "Cirugías", "Esterilización", "Gata"]);
assert.equal(rutaDeServicio(catalogo, "Peluquería"), null);
assert.equal(buscarServicio(catalogo, "Peluquería"), null);
assert.equal(buscarServicio(catalogo, "Consulta general").precio, 60000);
assert.equal(buscarServicio(catalogo, "Gata").precio, 280000);
assert.equal(precioPaquete(catalogo.subcategorias[1]), 702000);
assert.deepEqual(
    serviciosEnRango(catalogo, 80000, 150000).map((s) => s.nombre),
    ["Consulta a domicilio", "Dermatología", "Cardiología", "Con anestesia", "Triple felina"]
);

// Caso borde: categoría vacía.
const vacia = { nombre: "Vacía", servicios: [], subcategorias: [] };
assert.equal(contarServicios(vacia), 0);
assert.equal(buscarServicio(vacia, "Nada"), null);
assert.equal(precioPaquete(vacia), 0);

console.log("Catálogo original del profesor:");
listarCatalogo(catalogo);
assert.equal(agregarOftalmologia(catalogo), true);
assert.equal(contarServicios(catalogo), 10);
assert.equal(profundidad(catalogo), 4);
console.log("\nDespués de agregar Oftalmología:");
listarCatalogo(catalogo);
console.log("MiniRetos 9 y 10: OK");
