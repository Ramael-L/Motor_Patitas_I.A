const RegistroClinico = require("./RegistroClinico.js");
const datosClinicos = require("./dominio/datosClinicos.js");

function crearRegistroInicial() {
    const registro = new RegistroClinico();

    for (const fila of datosClinicos) {
        const { mascota, ...atencion } = fila;
        registro.registrarAtencion(mascota, atencion);
    }
    return registro;
}

function mostrarHistoriales(registro) {
    for (const mascota of registro.listarMascotas()) {
        const historial = registro.obtenerHistorial(mascota);
        let costoTotal = 0;
        let ultimaReferenciaVacuna = null;

        console.log("\nHISTORIAL DE " + mascota);
        historial.recorrer((atencion) => {
            console.log(atencion.fecha, "-", atencion.motivo, "-", atencion.veterinario, "- $" + atencion.costo);
            costoTotal += atencion.costo;
            if (atencion.motivo.toLowerCase().includes("vacunación")) {
                ultimaReferenciaVacuna = atencion;
            }
        });

        // Localizar la última vacunación con buscar (nunca índices).
        const vacunacion = historial.buscar((atencion) => atencion === ultimaReferenciaVacuna);
        console.log("Número de atenciones:", historial.obtenerTamanio());
        console.log("Costo total: $" + costoTotal);
        console.log("Última vacunación:", vacunacion === null ? "sin registro" : vacunacion.fecha);
    }
}

if (require.main === module) {
    mostrarHistoriales(crearRegistroInicial());
}

module.exports = { crearRegistroInicial, mostrarHistoriales };
