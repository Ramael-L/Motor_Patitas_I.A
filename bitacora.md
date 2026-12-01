# Bitácora de estudio — Patitas-Motor-I.A

## MiniReto 1: nodo manual

`cabeza → [vacunación] → [control de peso] → [limpieza dental] → null`

Si `cabeza.siguiente = null`, el recorrido solo encuentra la primera atención; los otros nodos quedan fuera del camino accesible desde `cabeza`. Costo antes de cortar: 85.000 + 40.000 + 150.000 = **275.000**.

## MiniReto 2: lista dinámica

Guardar `cabeza` y `cola` permite agregar al inicio y al final en O(1). Se probaron seis casos: lista vacía, con uno y con varios nodos, para ambos extremos.
