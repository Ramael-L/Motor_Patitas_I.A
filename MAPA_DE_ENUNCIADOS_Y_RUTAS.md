# Mapa de los 12 MiniRetos: enunciado → archivo → prueba

Este documento es un índice de estudio basado en lo compartido por el estudiante: los enunciados originales de los MiniRetos 1–4 (archivo enviado) y de los MiniRetos 5–12 (mensaje de conversación). Su propósito es **no olvidar los requisitos del profesor** al estudiar desde cero. No hace falta terminar los doce retos de golpe: trabajar uno, probarlo, explicarlo, hacer commit y recién entonces avanzar.

**Reglas del trabajo:** (1) no borrar ni rehacer lo que ya funciona, (2) mostrar la ruta exacta de cada archivo antes de tocarlo, (3) JavaScript sencillo y bien indentado, (4) respetar los nombres originales del GitHub, (5) explicar cada instrucción nueva y cada caso borde, (6) probar los CHECK, (7) confirmar la raíz y el remoto Git antes de hacer `add`, `commit` y `push`.

> Nota sobre las rutas: las versiones anteriores usaban `src/Nodo.js`, `src/lista.js`, `Pruebas/nodo.js`, `Pruebas/ListaEnlazada.js`, `Bitacora.md` y `README.md`. El profesor pide algunas rutas en minúscula y también `src/ListaEnlazada.js`. La versión final ofrece archivos de compatibilidad para ambas convenciones. En el MiniReto 12, las clases se organizan en `src/estructuras/` y `src/dominio/`, tal como exige el enunciado. No copies este proyecto encima del repositorio original `Patitas-Motor`.

## MiniReto 1 — Representar atenciones con nodos manuales

**Enunciado operativo:** crear un repositorio público, la clase `Nodo` con `dato` y `siguiente = null`, tres atenciones de Lola, enlaces cronológicos, `cabeza`, dos recorridos con `while` (imprimir y sumar), dibujar y perder un enlace, commit y push.

**Archivos:** `src/Nodo.js`, `Pruebas/nodo.js`, `Bitacora.md`, `README.md`.

**CHECK:** `node Pruebas/nodo.js` imprime vacunación, control y limpieza en orden; total $275.000; sin arreglos ni índices; diagrama y corte del enlace en bitácora; repositorio público con commit.

**Preguntas de estudio:** ¿qué son `this.dato`, `this.siguiente`, `null`, `cabeza` y `while`? ¿Por qué hay que avanzar con `.siguiente`?

## MiniReto 2 — Lista enlazada administrada por una clase

**Enunciado operativo:** dibujar seis situaciones (agregar al final o al inicio de una lista vacía, con un nodo y con varios); crear `ListaEnlazada` con `cabeza`, `cola` y `tamanio`; agregar al final e inicio O(1); recorrer con callback; pasar a arreglo; consultar vacío y tamaño; verificar estados después de cada operación; commit y push.

**Archivos:** `src/lista.js` (nombre original, acceso compatible con `src/ListaEnlazada.js`), `Pruebas/ListaEnlazada.js`, `Bitacora.md`.

**CHECK:** seis dibujos y seis pruebas; ambas inserciones sin ciclos; primer nodo compartido por cabeza y cola; contenido, tamaño y `cola.siguiente` válidos.

**Preguntas:** ¿por qué guardar `cola`? ¿qué referencias cambian con una inserción? ¿qué es callback? ¿qué significa O(1)?

## MiniReto 3 — Buscar, insertar y eliminar

**Enunciado operativo:** implementar `buscar(condicion)`, `insertarDespuesDe(condicion,dato)` y `eliminar(condicion)`; dibujar eliminación de cabeza, intermedio y cola; probar seis casos borde; verificar referencias y tamaño; analizar O(n); commit y push.

**Archivos:** métodos nuevos en la clase `ListaEnlazada`; `Pruebas/correcciones.js`; `Bitacora.md`.

**CHECK:** eliminar vacío, único, cabeza, cola, inexistente e insertar después de cola; eliminar inexistente devuelve `null`; nueva cola termina en `null`.

**Preguntas:** ¿por qué necesitamos `anterior`? ¿por qué eliminar cola cuesta O(n)?

## MiniReto 4 — Registro clínico v0.1

**Enunciado operativo:** `RegistroClinico` con un historial por mascota, `registrarAtencion`; cargar ocho atenciones de Lola, Toby y Mía; reporte de número, total y última vacunación mediante `buscar`; comparar lista y arreglo en cinco operaciones; actualizar README; commit de v0.1.

**Archivos:** `src/dominio/RegistroClinico.js`, `src/dominio/datosClinicos.js`, `src/reporte.js`, `README.md`, `Bitacora.md`.

**CHECK:** Lola $275.000, Toby $265.000, Mía $280.000; vacunación o 'sin registro' sin índices; comparación de cinco complejidades.

**Preguntas:** ¿por qué un Map? ¿qué gana una lista y qué gana un arreglo?

## MiniReto 5 — Cola FIFO de recepción

**Enunciado operativo:** dibujar encolar Lola, Toby y Mía y desencolar una; crear `Cola` reutilizando Nodo y `frente`/`final`; cinco turnos como objetos; comparar 100.000 `encolar` y `desencolar` frente a `push`/`shift` con `console.time`; complejidades; commit y push.

**Archivos:** `src/estructuras/Cola.js`, `src/Cola.js`, `pruebas/cola.js`, `pruebas/medir-cola.js`, `Bitacora.md`.

**CHECK:** cinco turnos salen en orden; `desencolar` vacío devuelve `null`; frente/final vuelven a `null`; métodos sin ciclos; medición de 100.000 y explicación.

**Preguntas:** ¿qué es FIFO? ¿por qué `shift()` puede ser O(n)?

## MiniReto 6 — Urgencias primero

**Enunciado operativo:** dos colas separadas y `Recepcion`; calcular antes el horario manual de 7 mascotas; simulación por eventos en minutos con 20 minutos por consulta y un consultorio; horas y espera de cada una; dos promedios; comparar el cálculo manual; commit y push.

**Archivos:** `src/dominio/Recepcion.js`, `src/Recepcion.js`, `src/simulacion.js`, `pruebas/recepcion.js`, `Bitacora.md`.

**CHECK:** nunca atender antes de llegar; ninguna general si hay urgencia esperando; FIFO dentro de cada tipo; traza coincide; promedios urgencias 8,33 y generales 58,75 minutos.

**Preguntas:** ¿qué pasa si llega una urgencia durante la consulta actual? ¿por qué Rocky entra antes que Max?

## MiniReto 7 — Pila LIFO y editor reversible

**Enunciado operativo:** crear `Pila` con cinco métodos O(1), escoger implementación y justificar; `Editor` sobre `RegistroClinico` con agregar/eliminar/deshacer/rehacer; dos pilas, acciones reversibles; toda acción nueva limpia rehacer; traza de ocho pasos; commit y push.

**Archivos:** `src/estructuras/Pila.js`, `src/dominio/Editor.js`, `pruebas/editor.js`, `Bitacora.md`.

**CHECK:** agregar A, agregar B, eliminar A, deshacer, deshacer, rehacer, agregar C, rehacer; estados exactos de ambas pilas; el último rehacer no cambia nada; pilas vacías no fallan.

**Preguntas:** ¿qué es LIFO? ¿por qué dos pilas? ¿qué conserva una acción para poder revertirse?

## MiniReto 8 — Patitas v0.2 integrada

**Enunciado operativo:** extender simulación: cada consulta terminada va a `RegistroClinico` por el `Editor`; simular asignar una atención a otra mascota, deshacer y corregir; reporte final; sala vacía segura; tabla de estructuras/principios/uso/complejidad; README y commit v0.2.

**Archivos:** `src/simulacion.js`, `README.md`, `Bitacora.md`.

**CHECK:** `node src/simulacion.js` sin fallar, siete atenciones nuevas en mascotas correctas, sala vacía segura, tabla de estructuras completa.

**Preguntas:** ¿cómo se conectan Recepcion, Editor y RegistroClinico?

## MiniReto 9 — Catálogo recursivo

**Enunciado operativo:** guardar catálogo anidado, anotar caso base, reducción y combinación de cada función; `contarServicios`, `listarCatalogo`, `profundidad`; añadir Oftalmología dentro de Especializada sin modificar las funciones; traza de llamadas sobre Cirugías; commit y push.

**Archivos:** `src/dominio/catalogo.js`, `src/catalogo.js`, `pruebas/catalogo.js`, `Bitacora.md`.

**CHECK:** conteo original 9, sangría con `" ".repeat`, profundidad correcta, sin ciclos anidados de profundidad fija.

**IMPORTANTE:** faltan los datos originales del catálogo del profesor; los datos incluidos son **ejemplo provisional**. No confundir la tabla inventada para practicar con el enunciado real.

**Preguntas:** ¿qué es caso base? ¿cómo vuelve una función de la llamada recursiva?

## MiniReto 10 — Búsqueda recursiva, ruta y paquete

**Enunciado operativo:** `buscarServicio` con retorno temprano, `rutaDeServicio` como arreglo de nombres, `precioPaquete` con 10 % aplicado una sola vez al final, `serviciosEnRango`; probar primer nivel, profundo e inexistente; documentar error de descuento repetido; commit y push.

**Archivos:** `src/dominio/catalogo.js`, `pruebas/catalogo.js`, `Bitacora.md`.

**CHECK:** ruta Gata completa, Peluquería inexistente devuelve `null`, paquete Cirugías 702.000, cinco servicios entre 80.000 y 150.000 (con datos originales se debe revalidar).

**Preguntas:** ¿por qué un `return` temprano? ¿por qué separar suma recursiva y descuento?

## MiniReto 11 — Lista enlazada recursiva

**Enunciado operativo:** `tamanioRecursivo`, `costoTotalRecursivo`, `buscarRecursivo`, `imprimirAlReves` sin arreglos ni pilas explícitas; comparar con las versiones iterativas para tres mascotas; probar 100.000 atenciones, documentar RangeError; tabla de tiempo y memoria; decisión de métodos oficiales; commit y push.

**Archivos:** `src/estructuras/ListaEnlazada.js`, `pruebas/recursion.js`, `Bitacora.md`.

**CHECK:** valores recursivos e iterativos iguales, impresión inversa, prueba controlada de 100.000, comparación de tiempo/memoria y justificación.

**Preguntas:** ¿dónde está la pila si no se crea un arreglo? ¿por qué falla una recursión muy profunda?

## MiniReto 12 — Patitas v1.0 y pruebas finales

**Enunciado operativo:** demo de cinco secciones con un solo comando; mover las clases a `src/estructuras` y `src/dominio`; pruebas finales que impriman OK/FALLA, README de producto y tabla de complejidades, bitácora resumen de 12 retos; commit v1.0 y clonación limpia.

**Archivos:** `demo.js`, `pruebas/todo.js`, `README.md`, `Bitacora.md`, `src/estructuras/`, `src/dominio/`.

**CHECK:** `node demo.js` muestra cinco secciones; `node pruebas/todo.js` imprime todo OK; README y bitácora completos; commits separados por MiniReto. La prueba de clonar desde GitHub debe hacerla el estudiante una vez que suba los cambios.

**Preguntas:** ¿qué es `require`? ¿qué módulo depende de qué estructura? ¿cómo ejecutar desde cero?

---

## Plan para estudiar desde cero

Cada sesión se trabaja así, sin saltarse pasos:

1. **Leer el enunciado del MiniReto del día** y subrayar sus verbos: crear, insertar, eliminar, probar, documentar.
2. **Dibujar o predecir la salida ANTES de programar** (en la bitácora cuando lo pide).
3. **Elegir el archivo exacto**; decir su ruta y cuáles no modificar.
4. **Escribir en fragmentos pequeños**: concepto, ejemplo mínimo, prueba.
5. **Comparar con CHECK** uno por uno; corregir los casos borde.
6. **Explicar en voz alta tres cosas:** qué entra, qué cambia y qué devuelve.
7. **Verificar Git y guardar ese MiniReto**, no toda la semana en un único commit.

Esta guía sirve como índice del trabajo; para entender el funcionamiento lee `GUIA_PASO_A_PASO.md` y mira el archivo real de cada reto.
