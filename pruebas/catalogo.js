const assert = require("node:assert/strict");
const { catalogo, contarServicios, profundidad, listarCatalogo, agregarOftalmologia } = require("../src/catalogo.js");
assert.equal(contarServicios(catalogo), 9);
assert.equal(profundidad(catalogo), 3);
listarCatalogo(catalogo);
assert.equal(agregarOftalmologia(catalogo), true);
assert.equal(contarServicios(catalogo), 10);
assert.equal(profundidad(catalogo), 4);
console.log("MiniReto 9: OK");
