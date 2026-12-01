const Pila = require("../estructuras/Pila.js");

class Editor {
    constructor(registro) {
        this.registro = registro;
        this.deshacerPila = new Pila();
        this.rehacerPila = new Pila();
    }

    agregar(mascota, atencion) {
        this.registro.registrarAtencion(mascota, atencion);
        this.deshacerPila.apilar({ tipo: "agregar", mascota, atencion });
        this.rehacerPila.vaciar();
        return atencion;
    }

    eliminar(mascota, condicion) {
        const historial = this.registro.obtenerHistorial(mascota);
        if (historial === null) {
            return null;
        }

        // Guardamos el anterior para poder restaurar la posición exacta.
        let anterior = null;
        let actual = historial.cabeza;
        while (actual !== null && !condicion(actual.dato)) {
            anterior = actual;
            actual = actual.siguiente;
        }
        if (actual === null) {
            return null;
        }

        const atencion = historial.eliminar((dato) => dato === actual.dato);
        this.deshacerPila.apilar({
            tipo: "eliminar",
            mascota,
            atencion,
            anterior: anterior === null ? null : anterior.dato
        });
        this.rehacerPila.vaciar();
        return atencion;
    }

    deshacer() {
        const accion = this.deshacerPila.desapilar();
        if (accion === null) {
            return null;
        }

        const historial = this.registro.obtenerHistorial(accion.mascota);
        if (accion.tipo === "agregar") {
            historial.eliminar((dato) => dato === accion.atencion);
        } else if (accion.anterior === null) {
            historial.agregarAlInicio(accion.atencion);
        } else {
            historial.insertarDespuesDe(
                (dato) => dato === accion.anterior,
                accion.atencion
            );
        }

        this.rehacerPila.apilar(accion);
        return accion;
    }

    rehacer() {
        const accion = this.rehacerPila.desapilar();
        if (accion === null) {
            return null;
        }

        if (accion.tipo === "agregar") {
            this.registro.registrarAtencion(accion.mascota, accion.atencion);
        } else {
            const historial = this.registro.obtenerHistorial(accion.mascota);
            historial.eliminar((dato) => dato === accion.atencion);
        }

        this.deshacerPila.apilar(accion);
        return accion;
    }
}

module.exports = Editor;
