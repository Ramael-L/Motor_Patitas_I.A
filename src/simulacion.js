// MiniReto 6: versión inicial para evaluar prioridades sin historiales aún.
const Recepcion = require("./Recepcion.js");
const turnosSabado = [
    { mascota: "Toby", horaLlegada: "8:00", tipo: "General", motivo: "Control de vacunas" },
    { mascota: "Max", horaLlegada: "8:05", tipo: "General", motivo: "Revisión de piel" },
    { mascota: "Luna", horaLlegada: "8:10", tipo: "Urgencia", motivo: "Intoxicación" },
    { mascota: "Simón", horaLlegada: "8:20", tipo: "General", motivo: "Corte de uñas" },
    { mascota: "Kira", horaLlegada: "8:25", tipo: "Urgencia", motivo: "Herida en pata" },
    { mascota: "Nala", horaLlegada: "8:40", tipo: "General", motivo: "Desparasitación" },
    { mascota: "Rocky", horaLlegada: "9:00", tipo: "Urgencia", motivo: "Dificultad para respirar" }
];
function aMinutos(hora) {
    const [h, m] = hora.split(":").map(Number);
    return h * 60 + m;
}
function aHora(n) {
    return Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0");
}
function simularManana() {
    const recepcion = new Recepcion();
    const resultados = [];
    let indice = 0, tiempo = aMinutos("8:00");
    while (indice < turnosSabado.length || !recepcion.estaVacia()) {
        if (recepcion.estaVacia() && indice < turnosSabado.length) {
            tiempo = Math.max(tiempo, aMinutos(turnosSabado[indice].horaLlegada));
        }
        while (indice < turnosSabado.length && aMinutos(turnosSabado[indice].horaLlegada) <= tiempo) {
            recepcion.registrarLlegada(turnosSabado[indice]);
            indice++;
        }
        const turno = recepcion.llamarSiguiente();
        if (turno === null) continue;
        resultados.push({
            mascota: turno.mascota, tipo: turno.tipo,
            horaLlegada: turno.horaLlegada,
            horaAtencion: aHora(tiempo), espera: tiempo - aMinutos(turno.horaLlegada)
        });
        tiempo += 20;
    }
    return resultados;
}
if (require.main === module) {
    for (const r of simularManana()) console.log(r);
}
module.exports = { simularManana, aMinutos, aHora, turnosSabado };
