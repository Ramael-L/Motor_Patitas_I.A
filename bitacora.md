# Bitácora — Patitas Motor, Semana 2 Día 1

## MiniReto 1 — Realización de los puntos 1 al 7

### 1. Lista enlazada original

Primero creé tres nodos que representan las atenciones veterinarias de Lola. También creé la carpeta del proyecto y las carpetas `src` y `Pruebas`.

```text
cabeza
   |
   v
[Vacunación] --> [Control de peso] --> [Limpieza dental] --> null
```

Cada nodo contiene información de una atención y una referencia llamada `siguiente`, que permite conectarlo con otro nodo.

### 2. Aprendí cómo conectar los nodos

```javascript
atencion1.siguiente = atencion2;
atencion2.siguiente = atencion3;

const cabeza = atencion1;
```

Con estas instrucciones conecté las tres atenciones y guardé una referencia al primer nodo.

### 3. Perdí un enlace a propósito

Como lo pide el ejercicio, eliminé intencionalmente la conexión entre el primer y el segundo nodo:

```javascript
atencion1.siguiente = null;
```

El diagrama queda así:

```text
cabeza
   |
   v
[Vacunación] --> null

[Control de peso] --> [Limpieza dental] --> null
```

### 4. ¿Qué ocurre con el recorrido?

Utilicé un ciclo `while` para recorrer la lista:

```javascript
let actual = cabeza;

while (actual !== null) {
    console.log(actual.dato);
    actual = actual.siguiente;
}
```

Después de romper el enlace, el programa solamente muestra la primera atención (vacunación, $85.000).

### 5. Mi explicación

Al cambiar `atencion1.siguiente` por `null`, rompí la conexión con el segundo nodo. El recorrido comienza en `cabeza`, muestra la primera atención y termina porque `actual` pasa a ser `null`.

Los otros dos nodos siguen existiendo, pero ya no puedo llegar a ellos recorriendo la lista desde `cabeza`. En mi prueba, las variables `atencion2` y `atencion3` todavía los conservan.

### 6. Conclusión — 17 de noviembre de 2026

Aprendí que las listas enlazadas dependen de las conexiones entre sus nodos. Si se pierde un enlace, el recorrido puede terminar antes de llegar a todos los elementos.

También comprendí que `null` indica el final de una lista y que debemos tener cuidado al modificar la propiedad `siguiente`. En el recorrido original, el costo total fue **$275.000**.

---

## MiniReto 2 — Lista enlazada con cabeza y cola

**Dibujos que debo estudiar antes de programar los seis casos.** En todos cambia `tamanio` en +1.

### Agregar al final

**1. Lista vacía**

```text
Antes: cabeza = null; cola = null; tamanio = 0
Después: cabeza --> [A] --> null
                    ^
                   cola             tamanio = 1
```

Cambian `cabeza` y `cola`: ambas apuntan al nuevo nodo.

**2. Lista con un nodo**

```text
Antes: cabeza, cola --> [A] --> null
Después: cabeza --> [A] --> [B] --> null
                              ^
                             cola
```

Cambia `A.siguiente` y la referencia `cola` pasa a `B`.

**3. Lista con varios nodos**

```text
Antes: cabeza --> [A] --> [B] --> null (cola es B)
Después: cabeza --> [A] --> [B] --> [C] --> null (cola es C)
```

Cambia el `siguiente` de la cola anterior y luego cambia `cola`.

### Agregar al inicio

**4. Lista vacía**

```text
Antes: cabeza = null; cola = null; tamanio = 0
Después: cabeza, cola --> [A] --> null; tamanio = 1
```

Cambian `cabeza` y `cola` hacia el primer nodo.

**5. Lista con un nodo**

```text
Antes: cabeza, cola --> [B] --> null
Después: cabeza --> [A] --> [B] --> null
                              ^
                             cola
```

Cambia `A.siguiente` para señalar la antigua cabeza. Después `cabeza` pasa a ser `A`. La cola no cambia.

**6. Lista con varios nodos**

```text
Antes: cabeza --> [B] --> [C] --> null (cola es C)
Después: cabeza --> [A] --> [B] --> [C] --> null (cola es C)
```

Cambia el enlace del nuevo nodo y `cabeza`. La cola sigue siendo `C`.

### Complejidad de los métodos del MiniReto 2

| Método | Complejidad | Justificación |
|---|---|---|
| `agregarAlFinal` | O(1) | Usa `cola`, sin recorrer nodos. |
| `agregarAlInicio` | O(1) | Cambia directamente `cabeza`. |
| `recorrer` | O(n) | Visita los n nodos. |
| `aArreglo` | O(n) | Copia n datos en un arreglo. |
| `estaVacia` | O(1) | Solo revisa `cabeza`. |
| `obtenerTamanio` | O(1) | Solo devuelve `tamanio`. |

En `Pruebas/ListaEnlazada.js` se comprueban los seis casos; después de cada operación revisé `cabeza`, `cola`, `tamanio`, el orden de `aArreglo()` y que `cola.siguiente` fuera `null`.

## MiniReto 3 — Corregir el historial

**Dibujos antes de programar la eliminación:**

### 1. Eliminar la cabeza

```text
Antes: cabeza --> [A] --> [B] --> [C] --> null
Después: cabeza -------> [B] --> [C] --> null
```

La nueva cabeza es `B`. Si solo existía `A`, tanto `cabeza` como `cola` quedan en `null`.

### 2. Eliminar un nodo intermedio

```text
Antes: [A] --> [B] --> [C] --> null
Después: [A] ----------> [C] --> null
```

Se actualiza `anterior.siguiente` para saltar `B`.

### 3. Eliminar la cola

```text
Antes: cabeza --> [A] --> [B] --> [C] --> null
Después: cabeza --> [A] --> [B] --> null
                               ^
                              cola
```

La cola debe cambiar a `B`, que es el nodo anterior. `B.siguiente` queda en `null`.

**Casos borde probados:**

1. Eliminar de una lista vacía: devuelve `null`.
2. Eliminar el único nodo: deja la lista vacía.
3. Eliminar la cabeza: cambia `cabeza` correctamente.
4. Eliminar la cola: cambia `cola` correctamente y `cola.siguiente` es `null`.
5. Eliminar algo inexistente: devuelve `null` y no modifica la lista.
6. Insertar después de la cola: la nueva cola es el nodo insertado.

Además probé la búsqueda y la inserción/eliminación de un nodo intermedio.

### Complejidad del MiniReto 3

| Método | Complejidad | Justificación |
|---|---|---|
| `buscar` | O(n) | Puede visitar toda la lista. |
| `insertarDespuesDe` | O(n) | Busca el nodo; enlazar es O(1). |
| `eliminar` | O(n) | Busca el nodo y su anterior. |

**¿Por qué eliminar la cola requiere recorrer?** En una lista simplemente enlazada cada nodo solo sabe quién viene después. Aunque tenemos `cola`, no sabemos cuál es el nodo anterior a ella. Para encontrar ese anterior y convertirlo en la nueva cola debemos recorrer desde `cabeza`. Por eso la eliminación general de la cola es O(n).

## MiniReto 4 — Patitas v0.1

Usé un objeto llamado `historiales` para guardar una lista enlazada por mascota. `RegistroClinico` crea la lista cuando registra la primera atención y agrega las demás al final.

### Resultados esperados

| Mascota | Atenciones | Costo total | Última vacunación |
|---|---:|---:|---|
| Lola | 3 | $275.000 | 02/02, vacunación anual |
| Toby | 3 | $265.000 | 05/04, vacunación anual |
| Mía | 2 | $280.000 | sin registro |

Para obtener la última vacunación recorrí cada historial en orden, guardé la referencia de la vacunación más reciente encontrada y después la recuperé utilizando `buscar`. No utilicé índices para acceder a las atenciones.

### Comparación: lista enlazada frente a arreglo

| Operación | Lista simplemente enlazada con cola | Arreglo de JavaScript |
|---|---|---|
| Agregar al final | O(1) | O(1) amortizado (`push`) |
| Agregar al inicio | O(1) | O(n) (`unshift` desplaza elementos) |
| Acceder a la atención número k | O(n) | O(1) |
| Buscar por condición | O(n) | O(n) |
| Eliminar la primera atención | O(1) | O(n) (`shift` desplaza elementos) |

**Conclusión:** la lista enlazada es útil cuando agregamos atenciones al inicio o al final, porque cambia pocas referencias. El arreglo es más cómodo cuando necesito acceder directamente a un elemento por su posición. No siempre una estructura es mejor: depende de la operación que hagamos.

## Mi aprendizaje sobre los nombres y las rutas

En este proyecto conservé los nombres de los archivos que tenía en GitHub. Linux diferencia `Pruebas` de `pruebas`, y `nodo.js` de `nodos.js`. Por eso debo ejecutar los comandos con las mismas mayúsculas que aparecen en VS Code. Para que los comandos del profesor también funcionen, el proyecto final añade accesos compatibles con las rutas `pruebas/`, `src/ListaEnlazada.js` y `bitacora.md`. Al estudiar cada etapa conservaré y editaré mis archivos originales con cuidado.

---

## MiniReto 5 — Cola FIFO de la recepción

Antes de programar, imaginé la cola con `frente` (primero) y `final` (último):

```text
Al empezar: frente = null; final = null; cantidad = 0
Encolar Lola: frente, final --> [Lola] --> null
Encolar Toby: frente --> [Lola] --> [Toby] --> null (final = Toby)
Encolar Mía:  frente --> [Lola] --> [Toby] --> [Mía] --> null (final = Mía)
Desencolar:   frente --> [Toby] --> [Mía] --> null (final = Mía)
Devuelto: Lola
```

Al sacar la última mascota, `frente` y `final` vuelven a ser `null`. Sacar de una cola vacía devuelve `null`, sin errores. Cinco turnos se probaron en `pruebas/cola.js` y salieron en el mismo orden en que entraron.

### Comparación con arreglo: 100.000 turnos

Ejecuté `node pruebas/medir-cola.js`, que usa `console.time()` y `console.timeEnd()` para medir cada operación. Ejemplo de una ejecución local con Node.js 22 (los tiempos cambian según el equipo):

| Operación sobre 100.000 turnos | Cola con nodos | Arreglo |
|---|---:|---:|
| Agregar | 11,640 ms | 3,262 ms (`push`) |
| Quitar | 1,962 ms | 510,129 ms (`shift`) |

La cola de nodos no necesita desplazar elementos al desencolar. Un arreglo con `shift()` debe mover los elementos posteriores. Para comprobar tus propias cifras, vuelve a ejecutar el comando en tu computador; no copies estas cifras como una medición tuya.

| Operación | Cola enlazada | Arreglo con `push` / `shift` |
|---|---|---|
| Encolar | O(1) | O(1) amortizado |
| Desencolar | O(1) | O(n) |
| Ver frente | O(1) | O(1) con `arreglo[0]` |
| Saber si está vacía | O(1) | O(1) |
| Obtener tamaño | O(1) | O(1) |

## MiniReto 6 — Urgencias primero

**Regla importante:** cuando el consultorio termina una atención, primero se registran las mascotas que YA llegaron y solo entonces se decide quién sigue. No se interrumpe una consulta que ya comenzó.

Calculé manualmente una consulta de 20 minutos por mascota, empezando a las 8:00, con un solo consultorio:

| Orden | Mascota | Tipo | Llegada | Inicio | Espera (min) |
|---:|---|---|---|---|---:|
| 1 | Toby | General | 8:00 | 8:00 | 0 |
| 2 | Luna | Urgencia | 8:10 | 8:20 | 10 |
| 3 | Kira | Urgencia | 8:25 | 8:40 | 15 |
| 4 | Rocky | Urgencia | 9:00 | 9:00 | 0 |
| 5 | Max | General | 8:05 | 9:20 | 75 |
| 6 | Simón | General | 8:20 | 9:40 | 80 |
| 7 | Nala | General | 8:40 | 10:00 | 80 |

- Urgencias: `(10 + 15 + 0) / 3 = 8,33` minutos de espera promedio.
- Generales: `(0 + 75 + 80 + 80) / 4 = 58,75` minutos.

Rocky comienza a las 9:00 porque su urgencia ya llegó cuando el consultorio queda libre. Max había llegado antes, pero las urgencias tienen prioridad. Si una urgencia llega mientras otra mascota está siendo atendida, espera hasta que se desocupe el consultorio.

La simulación `src/simulacion.js` coincide con el cálculo manual. No fue necesario corregir diferencias entre la traza manual y la ejecución. Si en otra prueba hay una diferencia, anotaré el síntoma, una hipótesis y la corrección.

## MiniReto 7 — Pila LIFO para deshacer y rehacer

Elegí implementar la pila con **nodos**, reutilizando la clase `Nodo`. Así, apilar, desapilar, mirar el tope, comprobar si está vacía y obtener su tamaño son todas O(1). No hay recorridos en esos cinco métodos.

**Traza antes de programar:** el elemento más a la izquierda de cada pila es el **tope**. `+A` significa agregar A, `-A` significa eliminar A.

| Paso | Historial | Pila deshacer (tope a la izquierda) | Pila rehacer (tope a la izquierda) |
|---|---|---|---|
| 1. Agregar A | A | +A | vacía |
| 2. Agregar B | A, B | +B, +A | vacía |
| 3. Eliminar A | B | -A, +B, +A | vacía |
| 4. Deshacer | A, B | +B, +A | -A |
| 5. Deshacer | A | +A | +B, -A |
| 6. Rehacer | A, B | +B, +A | -A |
| 7. Agregar C | A, B, C | +C, +B, +A | vacía |
| 8. Rehacer | A, B, C | +C, +B, +A | vacía |

Cuando aparece una acción nueva (paso 7), la pila de rehacer se limpia. Por eso el último `rehacer()` devuelve `null` y no cambia el historial. También comprobé que deshacer y rehacer con sus pilas vacías no produce errores.

## MiniReto 8 — Patitas v0.2: recepción integrada

Conecté `Recepcion` y `Editor` con `RegistroClinico`. Cada vez que termina una consulta, creo una atención y la registro en el historial de su mascota.

Para simular el error, al terminar la consulta de Luna registré su atención por equivocación en Toby. Inmediatamente llamé a `deshacer()` para eliminar esa acción, y después la agregué correctamente a Luna. El reporte final muestra **siete atenciones nuevas**, exactamente una para cada mascota del sábado.

Probé llamar a `llamarSiguiente()` con ambas colas vacías: devuelve `null` y el programa muestra `Sin pacientes` sin fallar.

### Estructuras usadas en el motor

| Estructura | Principio | Uso en Patitas | Operaciones principales |
|---|---|---|---|
| Nodo | Referencias | Guarda cada elemento y su enlace | Crear O(1) |
| Lista enlazada | Secuencial | Historial clínico ordenado | Agregar inicio/final O(1); buscar/eliminar O(n) |
| Cola | FIFO | Turnos de recepción | Encolar/desencolar O(1) |
| Pila | LIFO | Deshacer y rehacer | Apilar/desapilar O(1) |
| Map | Clave y valor | Índice de historiales por mascota | Consulta O(1) promedio |

## MiniReto 9 — Recorrer un catálogo con recursión

**Datos verificados:** se utiliza el catálogo EXACTO que entregó el profesor: Consultas (general, domicilio y Especializada), Cirugías (Esterilización y Limpieza dental) y Vacunas. En total son 9 servicios y 3 niveles antes de la modificación.

### Diseñar cada función ANTES de escribir código

| Función | Caso base (deja de bajar) | Reducción (problema más pequeño) | Combinación (une respuestas) |
|---|---|---|---|
| `contarServicios` | La categoría no tiene subcategorías | Contar cada subcategoría con la misma función | Sumar los servicios del nivel y de los hijos |
| `listarCatalogo` | No quedan subcategorías que mostrar | Llamar sobre cada hija con `nivel + 1` | Mostrar la categoría, sus servicios y luego sus hijas |
| `profundidad` | Una categoría sin hijas tiene profundidad 1 | Calcular la profundidad de cada hija | Conservar el máximo `1 + profundidad(hija)` |

`listarCatalogo` utiliza `" ".repeat(nivel * 2)` para la sangría. Ninguna función supone que solo existen dos o tres niveles; se adapta a la profundidad de los datos.

### Traza de la pila de llamadas: Cirugías

```text
contarServicios(Cirugías)
    total propio = 0
    llama contarServicios(Esterilización)
        total propio = 2 (Gata, Perra)
        sin subcategorías; devuelve 2
    llama contarServicios(Limpieza dental)
        total propio = 1 (Con anestesia)
        sin subcategorías; devuelve 1
    total = 0 + 2 + 1
    devuelve 3
```

Con el catálogo original, `contarServicios(catalogo) = 9` y `profundidad(catalogo) = 3`. Al añadir Oftalmología **dentro de Especializada**, el conteo cambia a **10** y la profundidad pasa a **4** (Patitas → Consultas → Especializada → Oftalmología). El listado la muestra sin cambiar la función.

## MiniReto 10 — Buscar, rutas y paquetes recursivos

En `buscarServicio` y `rutaDeServicio` usé **retorno temprano**: cuando encontramos la primera coincidencia, devolvemos el resultado y no seguimos buscando en otras ramas. Si no existe, devolvemos `null`.

La ruta profunda del catálogo oficial es `Patitas > Cirugías > Esterilización > Gata`. Una búsqueda inexistente como `Peluquería` devuelve `null`.

### Error frecuente: descontar en cada llamada

**Correcto:** sumar todas las ramas de Cirugías y descontar el 10 % al final:

```text
Gata = 280.000
Perra = 350.000
Con anestesia = 150.000
Total = 780.000
Descuento al final = 780.000 × 0,90 = 702.000
```

**Incorrecto:** aplicar el 10 % dentro de cada llamada:

```text
Esterilización: (280.000 + 350.000) × 0,90 = 567.000
Limpieza dental: 150.000 × 0,90 = 135.000
Cirugías: (567.000 + 135.000) × 0,90 = 631.800
```

Ese resultado es incorrecto porque los servicios de Esterilización recibieron dos descuentos. La función `sumarPrecios` solo acumula; `precioPaquete` aplica el descuento **una sola vez**.

En el catálogo oficial, `serviciosEnRango(catalogo, 80000, 150000)` encuentra cinco: Consulta a domicilio, Dermatología, Cardiología, Con anestesia y Triple felina. Probé casos de primer nivel, nivel profundo, inexistente y categoría vacía.

## MiniReto 11 — Recursión sobre listas enlazadas

Las funciones auxiliares reciben un nodo. **Caso base:** si `nodo === null`, terminan devolviendo 0 o `null`, según la operación.

- `tamanioRecursivo`: `1 + contar(nodo.siguiente)`.
- `costoTotalRecursivo`: `nodo.dato.costo + sumar(nodo.siguiente)`.
- `buscarRecursivo`: si el nodo cumple la condición, devuelve su dato; si no, busca en el siguiente.
- `imprimirAlReves`: primero visita el siguiente y luego imprime el actual, por eso se imprime de atrás hacia adelante.

Las versiones iterativas y recursivas produjeron los mismos valores en Lola, Toby y Mía.

### Comparación de tiempo y memoria

| Operación | Versión iterativa: tiempo / memoria extra | Recursiva: tiempo / memoria extra |
|---|---|---|
| Obtener tamaño | O(1) / O(1), usando `tamanio` ya guardado | O(n) / O(n), contando llamadas |
| Sumar costos | O(n) / O(1), con acumulador | O(n) / O(n), con pila de llamadas |
| Buscar | O(n) / O(1), peor caso | O(n) / O(n), peor caso |
| Imprimir al revés | O(n) / O(n), si guardo nodos en un arreglo auxiliar | O(n) / O(n), con la pila de llamadas |

La versión oficial del motor conserva `obtenerTamanio` O(1), el recorrido iterativo para el costo y `buscar` iterativo para reducir memoria, porque soportan historiales grandes. `imprimirAlReves` queda como ejercicio recursivo y no se usa para listas enormes.

### Prueba con 100.000 nodos

Generé 100.000 atenciones y llamé `tamanioRecursivo()`. En la prueba del entorno de Node.js ocurrió `RangeError: Maximum call stack size exceeded`. El programa de prueba detecta el error para poder explicarlo sin detener el resto. **No es un error de los enlaces:** cada llamada recursiva ocupa memoria de la pila; 100.000 llamadas exceden el límite del entorno. La altura máxima permitida depende de la versión y de la configuración de Node.js.

## MiniReto 12 — Patitas v1.0: cierre de la semana

El archivo `demo.js` muestra cinco secciones: 1. catálogo; 2. mañana con urgencias; 3. corrección con deshacer/rehacer; 4. historiales finales; 5. búsqueda, ruta y paquete. `pruebas/todo.js` verifica casos normales y casos borde de las estructuras e imprime **OK** o **FALLA**.

Reorganicé las clases principales dentro de `src/estructuras/` y `src/dominio/`. Para conservar rutas compatibles con las instrucciones, los archivos originales de `src/` quedan como accesos compatibles mediante `require`; no duplican la lógica.

### Qué construí en cada MiniReto

| Reto | Aprendizaje y resultado |
|---:|---|
| 1 | Nodos manuales, referencias y recorrido con `while` |
| 2 | Lista enlazada, `cabeza`, `cola` e inserciones O(1) |
| 3 | Buscar, insertar en medio y eliminar sin romper enlaces |
| 4 | Registro clínico de tres mascotas y reporte v0.1 |
| 5 | Cola FIFO de recepción con `frente` y `final` |
| 6 | Dos colas con prioridad y cálculo de esperas |
| 7 | Pila LIFO y editor con deshacer/rehacer |
| 8 | Simulación integrada de siete consultas, v0.2 |
| 9 | Conteo, listado y profundidad recursivos |
| 10 | Buscar servicios, obtener rutas y aplicar un descuento una vez |
| 11 | Recursión sobre nodos y límite de pila de llamadas |
| 12 | Demostración v1.0, módulos organizados y pruebas finales |

**Decisión final:** lista enlazada para historiales que se agregan y recorren; cola para el orden de pacientes; dos colas para la prioridad; pila para deshacer y rehacer; `Map` para encontrar el historial por nombre; funciones recursivas para un catálogo anidado de profundidad desconocida. El código mantiene funciones iterativas en operaciones habituales sobre historiales grandes para no consumir demasiada memoria.

**Comandos de verificación final:**

```bash
node demo.js
node pruebas/todo.js
```

Antes de cualquier `git add`, compruebo `git rev-parse --show-toplevel` y `git remote -v` para asegurarme de estar dentro del repositorio correcto. Debo hacer un commit por MiniReto al trabajar las etapas una a una, y el lanzamiento final se identifica como **Patitas v1.0**.


## Nota sobre esta copia independiente

Esta implementación asistida por IA vive en `Patitas-Motor-I.A`. **No representa el trabajo propio del estudiante ni modifica el repositorio original `Patitas-Motor`**. El historial local se creó como una secuencia de 12 commits explicativos para estudiar los MiniRetos.
