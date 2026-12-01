# Patitas-Motor-I.A — Motor Patitas v1.0 (Semana 2)

Proyecto de práctica de JavaScript para administrar historiales clínicos de mascotas, atender turnos, corregir errores y consultar un catálogo de servicios.

## Importante antes de empezar

Este proyecto está preparado para **estudiar y transcribir manualmente**. Este es un repositorio de estudio NUEVO e INDEPENDIENTE. No reemplaza, clona ni modifica `Patitas-Motor` original. Incluye las rutas de compatibilidad de ejercicios anteriores y los nombres solicitados por el profesor:

- `src/Nodo.js`, `src/lista.js`, `Pruebas/nodo.js`, `Pruebas/ListaEnlazada.js`, `Bitacora.md`.
- También incluye rutas de compatibilidad (`pruebas/nodos.js`, `pruebas/lista.js`, `src/ListaEnlazada.js`, `bitacora.md`) para que funcionen los comandos del enunciado.
- **Al completar el MiniReto 12**, la lógica principal está en `src/estructuras/` y `src/dominio/`. Los archivos originales de `src/` son accesos compatibles que importan esa lógica; no debes mantener dos copias distintas de las clases.
- **Catálogo real del profesor:** transcrito del enunciado adjunto (Consultas, Cirugías, Vacunas, con Especializada y los servicios originales).

## Requisitos

- Node.js, VS Code, Git y GitHub.
- JavaScript CommonJS: `require` y `module.exports`.
- No necesita paquetes externos ni `npm install`.

## Comandos para ejecutar desde la carpeta principal

```bash
node Pruebas/nodo.js
node Pruebas/ListaEnlazada.js
node Pruebas/correcciones.js
node src/reporte.js
node pruebas/cola.js
node pruebas/medir-cola.js
node pruebas/recepcion.js
node pruebas/editor.js
node src/simulacion.js
node pruebas/catalogo.js
node pruebas/recursion.js
node demo.js
node pruebas/todo.js
```

La prueba de 100.000 nodos en `pruebas/recursion.js` provoca un `RangeError` **controlado y explicado**. No significa que falle el proyecto.

## Estructura

```text
Patitas-Motor-I.A/
├── src/
│   ├── estructuras/
│   │   ├── Nodo.js
│   │   ├── ListaEnlazada.js
│   │   ├── Cola.js
│   │   └── Pila.js
│   ├── dominio/
│   │   ├── RegistroClinico.js
│   │   ├── Recepcion.js
│   │   ├── Editor.js
│   │   ├── catalogo.js
│   │   └── datosClinicos.js
│   ├── Nodo.js              # nombre anterior conservado
│   ├── lista.js             # nombre anterior conservado
│   ├── ListaEnlazada.js     # nombre pedido por el profesor
│   ├── Cola.js, Pila.js, RegistroClinico.js, Recepcion.js, Editor.js, catalogo.js
│   ├── reporte.js
│   └── simulacion.js
├── Pruebas/                 # nombres originales del GitHub
│   ├── nodo.js
│   ├── ListaEnlazada.js
│   └── correcciones.js
├── pruebas/                 # pruebas nuevas y nombres del enunciado
│   ├── nodos.js, lista.js, correcciones.js
│   ├── cola.js, medir-cola.js, recepcion.js, editor.js
│   ├── catalogo.js, recursion.js, todo.js
├── Bitacora.md
├── bitacora.md             # acceso al texto de la bitácora
├── GUIA_PASO_A_PASO.md
├── demo.js
└── README.md
```

## ¿Qué hace cada estructura?

| Estructura | Uso | Operaciones importantes | Tiempo |
|---|---|---|---|
| Nodo | Guardar dato y enlace | Creación | O(1) |
| Lista enlazada simple | Historial secuencial | Agregar al inicio y al final (con cola) | O(1) |
| Lista enlazada simple | Historial secuencial | Buscar o eliminar por condición | O(n) |
| Cola | Recepción FIFO | Encolar, desencolar, ver frente | O(1) |
| Pila | Deshacer y rehacer LIFO | Apilar, desapilar, ver tope | O(1) |
| Map | Índice de mascotas | Buscar por nombre | O(1) promedio |
| Catálogo anidado | Servicios y subcategorías | Recorrido recursivo | O(n) nodos y servicios |

## Resultados esperados

**MiniReto 4 (historiales de la tabla):** Lola $275.000, Toby $265.000 y Mía $280.000.

**MiniRetos 6 y 8 (sábado):** Toby 8:00, Luna 8:20, Kira 8:40, Rocky 9:00, Max 9:20, Simón 9:40, Nala 10:00. Espera promedio: urgencias 8,33 min y generales 58,75 min. Son **siete** atenciones nuevas, una por mascota.

**MiniRetos 9 y 10 (catálogo del profesor):** 9 servicios, profundidad 3, ruta `Patitas > Cirugías > Esterilización > Gata`; paquete Cirugías $702.000; cinco servicios en el rango $80.000–$150.000.

**MiniReto 12:** `node demo.js` muestra cinco secciones y `node pruebas/todo.js` muestra `OK` en todas las pruebas.

## Cómo estudiar y cómo hacer los commits

Lee primero `MAPA_DE_ENUNCIADOS_Y_RUTAS.md`, después `GUIA_PASO_A_PASO.md` y finalmente `Bitacora.md`. Trabaja un MiniReto a la vez y ejecuta su prueba antes de guardar cada avance con Git. Una copia final del ZIP **no produce automáticamente doce commits históricos**: debes registrar cada MiniReto cuando lo implementes.

Antes de cualquier `git add`:

```bash
git rev-parse --show-toplevel
git remote -v
git status
```

La raíz debe ser la carpeta del proyecto, **no** tu carpeta personal `/home/cohorte8`. Comprueba también que `origin` sea tu repositorio Patitas Motor.

## Estilo de código

Utilizar cuatro espacios de sangría; un espacio alrededor de `=`, `+`, `===` y otros operadores; punto y coma al final de instrucciones; separación visual entre métodos; comentarios breves que expliquen el porqué. Mantener una sola responsabilidad por archivo.


## Historia de commits

Este repositorio independiente contiene **12 commits** de estudio, uno por cada MiniReto. `git log --oneline --reverse` permite seguirlos. Los commits están identificados como material preparado con IA, no como trabajo escrito manualmente por el estudiante.

## Repositorio de GitHub

Este repositorio de estudio está publicado en https://github.com/Ramael-L/Motor_Patitas_I.A. Contiene 12 commits de MiniRetos más un commit inicial de preparación.
