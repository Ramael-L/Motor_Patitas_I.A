# Ruta de estudio: qué hice, dónde y cómo comprobarlo

Proyecto independiente **Patitas-Motor-I.A**. Empieza por los ejercicios 1–4, después 5–8 y finalmente 9–12. Abre el código al lado del enunciado. Cada reto corresponde a un commit local de Git.

| MiniReto | Lo que implementé | Archivo principal | Cómo comprobarlo |
|---|---|---|---|
| 1 | Nodo y enlaces manuales; costo de Lola | `src/Nodo.js`, `pruebas/nodos.js` | `node pruebas/nodos.js` |
| 2 | Lista `cabeza/cola`, inserción O(1), callback | `src/estructuras/ListaEnlazada.js` | `node pruebas/lista.js` |
| 3 | Buscar, insertar después y eliminar sin perder referencias | `src/estructuras/ListaEnlazada.js` | `node pruebas/correcciones.js` |
| 4 | Map de historiales y reporte v0.1 | `src/dominio/RegistroClinico.js`, `src/reporte.js` | `node src/reporte.js` |
| 5 | Cola FIFO O(1) y comparación `push/shift` | `src/estructuras/Cola.js` | `node pruebas/cola.js`; `node pruebas/medir-cola.js` |
| 6 | Dos colas de prioridad, horas y espera | `src/dominio/Recepcion.js`, `src/simulacion.js` | `node pruebas/recepcion.js` |
| 7 | Pila LIFO y editor reversible | `src/estructuras/Pila.js`, `src/dominio/Editor.js` | `node pruebas/editor.js` |
| 8 | Integración v0.2; corrigió registro equivocado | `src/simulacion.js` | `node src/simulacion.js` |
| 9 | Contar, listar, profundidad recursivos | `src/dominio/catalogo.js` | `node pruebas/catalogo.js` |
| 10 | Buscar, ruta, descuentos, rango de precios | `src/dominio/catalogo.js` | `node pruebas/catalogo.js` |
| 11 | Recursión sobre lista y 100.000 nodos | `src/estructuras/ListaEnlazada.js` | `node pruebas/recursion.js` |
| 12 | Demostración y pruebas generales v1.0 | `demo.js`, `pruebas/todo.js` | `node demo.js`; `node pruebas/todo.js` |

## Cómo leer cada MiniReto

1. Lee el objetivo del profesor, sin ver la solución.
2. Entra en el archivo de la tabla y localiza los métodos nuevos.
3. Anota qué **parámetros** recibe, qué **devuelve** y dónde cambia `this`.
4. Ejecuta la prueba y explica por qué pasa cada caso borde.
5. Reescribe tu propia versión sin copiarla directamente.

## Comprobar el historial de doce commits

En la carpeta de este nuevo proyecto, `git log --oneline --reverse` permite ver un commit por MiniReto; en `bitacora.md` están los diagramas, complejidades, los casos borde y las trazas. La copia del ZIP sin `.git` sirve para leer; el archivo `.bundle` preserva el historial Git.

**Ojo:** no confundas este repositorio independiente con el repositorio original `Patitas-Motor`.
