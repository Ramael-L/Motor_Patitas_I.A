const assert = require("node:assert/strict");
const RegistroClinico = require("../src/RegistroClinico.js");
const Editor = require("../src/Editor.js");

const registro = new RegistroClinico();
const editor = new Editor(registro);
const mascota = "Lola";
const A = { fecha: "01/01", motivo: "A", costo: 10 };
const B = { fecha: "02/01", motivo: "B", costo: 20 };
const C = { fecha: "03/01", motivo: "C", costo: 30 };

function verificar(etapa, esperado, deshacer, rehacer) {
    const historial = registro.obtenerHistorial(mascota);
    const real = historial === null ? [] : historial.aArreglo().map((a) => a.motivo);
    assert.deepEqual(real, esperado);
    assert.equal(editor.deshacerPila.tamanio(), deshacer);
    assert.equal(editor.rehacerPila.tamanio(), rehacer);
    console.log(etapa + " | historial:", real.join(", ") || "vacío",
        "| deshacer:", editor.deshacerPila.aArreglo().map((a) => a.tipo),
        "| rehacer:", editor.rehacerPila.aArreglo().map((a) => a.tipo));
}

// Secuencia EXACTA del MiniReto 7.
editor.agregar(mascota, A);
verificar("1. agregar A", ["A"], 1, 0);
editor.agregar(mascota, B);
verificar("2. agregar B", ["A", "B"], 2, 0);
assert.equal(editor.eliminar(mascota, (a) => a === A), A);
verificar("3. eliminar A", ["B"], 3, 0);
editor.deshacer();
verificar("4. deshacer", ["A", "B"], 2, 1);
editor.deshacer();
verificar("5. deshacer", ["A"], 1, 2);
editor.rehacer();
verificar("6. rehacer", ["A", "B"], 2, 1);
editor.agregar(mascota, C);
verificar("7. agregar C", ["A", "B", "C"], 3, 0);
assert.equal(editor.rehacer(), null);
verificar("8. rehacer sin efecto", ["A", "B", "C"], 3, 0);

// Restauración exacta al deshacer una eliminación intermedia.
const registro2 = new RegistroClinico();
const editor2 = new Editor(registro2);
editor2.agregar("Toby", A);
editor2.agregar("Toby", B);
editor2.agregar("Toby", C);
editor2.eliminar("Toby", (a) => a === B);
editor2.deshacer();
assert.deepEqual(registro2.obtenerHistorial("Toby").aArreglo(), [A, B, C]);
console.log("MiniReto 7: OK");
