const Recepcion = require("./Recepcion.js");
const RegistroClinico = require("./RegistroClinico.js");
const Editor = require("./Editor.js");

const turnosSabado = [
    { mascota: "Toby", tutor: "Tutor Toby", horaLlegada: "8:00", tipo: "General", motivo: "Control de vacunas" },
    { mascota: "Max", tutor: "Tutor Max", horaLlegada: "8:05", tipo: "General", motivo: "Revisión de piel" },
    { mascota: "Luna", tutor: "Tutor Luna", horaLlegada: "8:10", tipo: "Urgencia", motivo: "Intoxicación" },
    { mascota: "Simón", tutor: "Tutor Simón", horaLlegada: "8:20", tipo: "General", motivo: "Corte de uñas" },
    { mascota: "Kira", tutor: "Tutor Kira", horaLlegada: "8:25", tipo: "Urgencia", motivo: "Herida en pata" },
    { mascota: "Nala", tutor: "Tutor Nala", horaLlegada: "8:40", tipo: "General", motivo: "Desparasitación" },
    { mascota: "Rocky", tutor: "Tutor Rocky", horaLlegada: "9:00", tipo: "Urgencia", motivo: "Dificultad para respirar" }
];

function aMinutos(hora) {
    const partes = hora.split(":");
    return Number(partes[0]) * 60 + Number(partes[1]);
}

function aHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const resto = minutos % 60;
    return horas + ":" + String(resto).padStart(2, "0");
}

function simularManana() {
    const recepcion = new Recepcion();
    const registro = new RegistroClinico();
    const editor = new Editor(registro);
    const resultados = [];
    let proximaLlegada = 0;
    let tiempo = aMinutos("8:00");
    let sumaUrgencias = 0;
    let sumaGenerales = 0;
    let cantidadUrgencias = 0;
    let cantidadGenerales = 0;
    let errorCorregido = false;

    while (proximaLlegada < turnosSabado.length || !recepcion.estaVacia()) {
        // El consultorio puede estar ocioso hasta la siguiente llegada.
        if (recepcion.estaVacia() && proximaLlegada < turnosSabado.length) {
            tiempo = Math.max(tiempo, aMinutos(turnosSabado[proximaLlegada].horaLlegada));
        }

        // Importante: registrar TODAS las llegadas, incluso las de la hora exacta.
        while (proximaLlegada < turnosSabado.length &&
               aMinutos(turnosSabado[proximaLlegada].horaLlegada) <= tiempo) {
            recepcion.registrarLlegada(turnosSabado[proximaLlegada]);
            proximaLlegada++;
        }

        const turno = recepcion.llamarSiguiente();
        if (turno === null) {
            continue;
        }

        const espera = tiempo - aMinutos(turno.horaLlegada);
        const fila = {
            mascota: turno.mascota,
            tipo: turno.tipo,
            horaLlegada: turno.horaLlegada,
            horaAtencion: aHora(tiempo),
            espera,
            motivo: turno.motivo
        };
        resultados.push(fila);

        if (turno.tipo === "Urgencia") {
            sumaUrgencias += espera;
            cantidadUrgencias++;
        } else {
            sumaGenerales += espera;
            cantidadGenerales++;
        }

        // Cada atención termina 20 minutos después de comenzar.
        tiempo += 20;
        const atencion = {
            fecha: "Sábado",
            motivo: turno.motivo,
            veterinario: "Consultorio 1",
            costo: 0
        };

        // MiniReto 8: simular una confusión y corregirla con deshacer.
        if (turno.mascota === "Luna") {
            editor.agregar("Toby", atencion);  // Error: mascota equivocada.
            editor.deshacer();                 // Quita el registro erróneo.
            editor.agregar("Luna", atencion);  // Registro correcto.
            errorCorregido = true;
        } else {
            editor.agregar(turno.mascota, atencion);
        }
    }

    // Sala vacía: devuelve null sin fallar.
    const llamadaVacia = recepcion.llamarSiguiente();
    return {
        resultados,
        registro,
        editor,
        llamadaVacia,
        errorCorregido,
        promedioUrgencias: sumaUrgencias / cantidadUrgencias,
        promedioGenerales: sumaGenerales / cantidadGenerales
    };
}

function mostrarSimulacion(simulacion) {
    console.log("\nORDEN DE ATENCIÓN DEL SÁBADO");
    for (const fila of simulacion.resultados) {
        console.log(fila.mascota + " (" + fila.tipo + ")", "llegó:", fila.horaLlegada,
            "inicio:", fila.horaAtencion, "espera:", fila.espera + " min");
    }

    console.log("Promedio urgencias:", simulacion.promedioUrgencias.toFixed(2), "min");
    console.log("Promedio generales:", simulacion.promedioGenerales.toFixed(2), "min");
    console.log("Llamada con sala vacía:", simulacion.llamadaVacia === null ? "Sin pacientes" : "ERROR");
    console.log("Error de recepción corregido:", simulacion.errorCorregido ? "Sí" : "No");

    console.log("\nHISTORIALES REGISTRADOS:");
    for (const mascota of simulacion.registro.listarMascotas()) {
        const historial = simulacion.registro.obtenerHistorial(mascota);
        console.log(mascota + ":", historial.obtenerTamanio(), "atención(es)");
        historial.recorrer((atencion) => {
            console.log("  -", atencion.motivo);
        });
    }
}

if (require.main === module) {
    mostrarSimulacion(simularManana());
}

module.exports = { turnosSabado, aMinutos, aHora, simularManana, mostrarSimulacion };
