const assert = require("node:assert/strict");
const ListaEnlazada = require("../src/lista.js");
const { crearRegistroInicial } = require("../src/reporte.js");

const registro = crearRegistroInicial();
for (const mascota of registro.listarMascotas()) {
    const lista = registro.obtenerHistorial(mascota);
    let costoIterativo = 0;
    lista.recorrer((dato) => { costoIterativo += dato.costo; });

    assert.equal(lista.tamanioRecursivo(), lista.obtenerTamanio());
    assert.equal(lista.costoTotalRecursivo(), costoIterativo);
    assert.equal(lista.buscarRecursivo((dato) => dato.costo === 0),
        lista.buscar((dato) => dato.costo === 0));
    console.log(mascota + ": versiones iterativas y recursivas coinciden");
}

console.log("\nHistorial de Lola al revés:");
registro.obtenerHistorial("Lola").imprimirAlReves();

const grande = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
    grande.agregarAlFinal({ costo: 1 });
}
assert.equal(grande.obtenerTamanio(), 100000);

try {
    const cantidad = grande.tamanioRecursivo();
    console.log("100000 nodos recursivos:", cantidad, "(no hubo desbordamiento en este entorno)");
} catch (error) {
    if (error instanceof RangeError) {
        console.log("100000 nodos recursivos: RangeError - se agotó la pila de llamadas");
    } else {
        throw error;
    }
}
console.log("MiniReto 11: OK");
