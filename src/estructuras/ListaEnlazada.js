const Nodo = require("./Nodo.js");

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    // MiniReto 2: inserciones O(1).
    agregarAlFinal(dato) {
        const nuevo = new Nodo(dato);

        if (this.cabeza === null) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            this.cola.siguiente = nuevo;
            this.cola = nuevo;
        }

        this.tamanio++;
    }

    agregarAlInicio(dato) {
        const nuevo = new Nodo(dato);

        if (this.cabeza === null) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            nuevo.siguiente = this.cabeza;
            this.cabeza = nuevo;
        }

        this.tamanio++;
    }

    recorrer(callback) {
        let actual = this.cabeza;

        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    aArreglo() {
        const datos = [];
        this.recorrer((dato) => {
            datos.push(dato);
        });
        return datos;
    }

    estaVacia() {
        return this.cabeza === null;
    }

    obtenerTamanio() {
        return this.tamanio;
    }

    // MiniReto 3: operaciones sobre los enlaces.
    buscar(condicion) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                return actual.dato;
            }
            actual = actual.siguiente;
        }

        return null;
    }

    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                const nuevo = new Nodo(dato);
                nuevo.siguiente = actual.siguiente;
                actual.siguiente = nuevo;

                if (this.cola === actual) {
                    this.cola = nuevo;
                }

                this.tamanio++;
                return true;
            }
            actual = actual.siguiente;
        }

        return false;
    }

    eliminar(condicion) {
        let actual = this.cabeza;
        let anterior = null;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                if (anterior === null) {
                    this.cabeza = actual.siguiente;
                } else {
                    anterior.siguiente = actual.siguiente;
                }

                if (this.cola === actual) {
                    this.cola = anterior;
                }

                this.tamanio--;
                const eliminado = actual.dato;
                actual.siguiente = null;
                return eliminado;
            }

            anterior = actual;
            actual = actual.siguiente;
        }

        return null;
    }

    // MiniReto 11: recursión con caso base nodo === null.
    tamanioRecursivo() {
        function contar(nodo) {
            if (nodo === null) {
                return 0;
            }
            return 1 + contar(nodo.siguiente);
        }

        return contar(this.cabeza);
    }

    costoTotalRecursivo() {
        function sumar(nodo) {
            if (nodo === null) {
                return 0;
            }
            return nodo.dato.costo + sumar(nodo.siguiente);
        }

        return sumar(this.cabeza);
    }

    buscarRecursivo(condicion) {
        function buscarEn(nodo) {
            if (nodo === null) {
                return null;
            }
            if (condicion(nodo.dato)) {
                return nodo.dato;
            }
            return buscarEn(nodo.siguiente);
        }

        return buscarEn(this.cabeza);
    }

    imprimirAlReves() {
        function imprimir(nodo) {
            if (nodo === null) {
                return;
            }
            imprimir(nodo.siguiente);
            console.log(nodo.dato);
        }

        imprimir(this.cabeza);
    }
}

module.exports = ListaEnlazada;
