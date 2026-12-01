const { catalogo, listarCatalogo, buscarServicio, rutaDeServicio, precioPaquete } = require("./src/catalogo.js");
const { simularManana } = require("./src/simulacion.js");
const RegistroClinico = require("./src/RegistroClinico.js");
const Editor = require("./src/Editor.js");

console.log("1. CATÁLOGO DE SERVICIOS");
listarCatalogo(catalogo);

const manana = simularManana();
console.log("\n2. SIMULACIÓN CON URGENCIAS");
for (const turno of manana.resultados) {
    console.log(turno.mascota, turno.tipo, turno.horaLlegada,
        "inicio:", turno.horaAtencion, "espera:", turno.espera + " min");
}
console.log("Promedio urgencias:", manana.promedioUrgencias.toFixed(2));
console.log("Promedio generales:", manana.promedioGenerales.toFixed(2));

console.log("\n3. CORRECCIÓN CON DESHACER Y REHACER");
const editorDemo = new Editor(new RegistroClinico());
const atencion = { fecha: "Sábado", motivo: "Prueba de edición", costo: 0 };
editorDemo.agregar("Lola", atencion);
console.log("Agregar:", editorDemo.registro.obtenerHistorial("Lola").obtenerTamanio());
editorDemo.deshacer();
console.log("Deshacer:", editorDemo.registro.obtenerHistorial("Lola").obtenerTamanio());
editorDemo.rehacer();
console.log("Rehacer:", editorDemo.registro.obtenerHistorial("Lola").obtenerTamanio());
console.log("Error real de recepción corregido:", manana.errorCorregido ? "Sí" : "No");

console.log("\n4. HISTORIALES FINALES DE LA MAÑANA");
for (const mascota of manana.registro.listarMascotas()) {
    const historial = manana.registro.obtenerHistorial(mascota);
    console.log(mascota + ":", historial.obtenerTamanio(), "atención");
    historial.recorrer((dato) => console.log("  - " + dato.motivo));
}

console.log("\n5. BÚSQUEDA, RUTA Y PAQUETE");
console.log("Gata:", buscarServicio(catalogo, "Gata"));
console.log("Ruta:", rutaDeServicio(catalogo, "Gata").join(" > "));
console.log("Precio del paquete Cirugías:", precioPaquete(catalogo.subcategorias[1]));
