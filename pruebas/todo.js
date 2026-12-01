const assert = require("node:assert/strict");
const Nodo = require("../src/Nodo.js");
const ListaEnlazada = require("../src/lista.js");
const Cola = require("../src/Cola.js");
const Pila = require("../src/Pila.js");
const RegistroClinico = require("../src/RegistroClinico.js");
const Recepcion = require("../src/Recepcion.js");
const Editor = require("../src/Editor.js");
const { catalogo, contarServicios, buscarServicio } = require("../src/catalogo.js");
const { simularManana } = require("../src/simulacion.js");

function prueba(nombre, funcion) {
    try {
        funcion();
        console.log("OK:", nombre);
    } catch (error) {
        console.log("FALLA:", nombre, "-", error.message);
        process.exitCode = 1;
    }
}

prueba("Nodo - caso normal y enlace vacío", () => {
    const nodo = new Nodo("A");
    assert.equal(nodo.dato, "A");
    assert.equal(nodo.siguiente, null);
});

prueba("ListaEnlazada - vacía, inserción y eliminación", () => {
    const lista = new ListaEnlazada();
    assert.equal(lista.eliminar(() => true), null);
    lista.agregarAlFinal({ costo: 5 });
    lista.agregarAlInicio({ costo: 3 });
    assert.equal(lista.tamanioRecursivo(), 2);
    assert.equal(lista.costoTotalRecursivo(), 8);
    lista.eliminar((dato) => dato.costo === 5);
    assert.equal(lista.cola.siguiente, null);
});

prueba("Cola - FIFO, vacía y último turno", () => {
    const cola = new Cola();
    assert.equal(cola.desencolar(), null);
    cola.encolar("A");
    cola.encolar("B");
    assert.equal(cola.desencolar(), "A");
    assert.equal(cola.desencolar(), "B");
    assert.equal(cola.frente, null);
    assert.equal(cola.final, null);
});

prueba("Pila - LIFO y vacía", () => {
    const pila = new Pila();
    assert.equal(pila.desapilar(), null);
    pila.apilar("A");
    pila.apilar("B");
    assert.equal(pila.desapilar(), "B");
    assert.equal(pila.desapilar(), "A");
});

prueba("RegistroClinico - mascota nueva e inexistente", () => {
    const registro = new RegistroClinico();
    assert.equal(registro.obtenerHistorial("X"), null);
    registro.registrarAtencion("Lola", { costo: 10 });
    assert.equal(registro.obtenerHistorial("Lola").obtenerTamanio(), 1);
});

prueba("Recepcion - prioridad y sala vacía", () => {
    const recepcion = new Recepcion();
    assert.equal(recepcion.llamarSiguiente(), null);
    recepcion.registrarLlegada({ tipo: "General", mascota: "A" });
    recepcion.registrarLlegada({ tipo: "Urgencia", mascota: "B" });
    assert.equal(recepcion.llamarSiguiente().mascota, "B");
    assert.equal(recepcion.llamarSiguiente().mascota, "A");
});

prueba("Editor - deshacer, rehacer y vacío", () => {
    const editor = new Editor(new RegistroClinico());
    assert.equal(editor.deshacer(), null);
    const dato = { costo: 1 };
    editor.agregar("Lola", dato);
    editor.deshacer();
    editor.rehacer();
    assert.equal(editor.registro.obtenerHistorial("Lola").obtenerTamanio(), 1);
});

prueba("Catálogo - recursión y búsqueda inexistente", () => {
    assert.equal(contarServicios(catalogo), 9);
    assert.equal(buscarServicio(catalogo, "Nada"), null);
});

prueba("Simulación - siete historiales y ausencia de pacientes", () => {
    const resultado = simularManana();
    assert.equal(resultado.resultados.length, 7);
    assert.equal(resultado.registro.listarMascotas().length, 7);
    assert.equal(resultado.llamadaVacia, null);
});
