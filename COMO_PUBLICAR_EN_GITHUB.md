# Publicar ESTE proyecto como nuevo repositorio, sin tocar el original

**Nuevo nombre:** `Patitas-Motor-I.A` (GitHub también permite los puntos).
**Original que NO se toca:** `Ramael-L/Patitas-Motor`.

La conexión disponible en este chat no tiene permiso ni operación para **crear** repositorios nuevos. Primero crea uno **vacío** en https://github.com/new con el nombre exacto `Patitas-Motor-I.A`, público, y **sin agregar README, .gitignore ni licencia**.

## Opción A: usar el paquete con historial de 12 commits

1. Descarga y extrae el ZIP del proyecto completo, o restaura el bundle de Git (recomendado para preservar los commits).
2. Desde una terminal en una carpeta vacía ejecuta:

```bash
git clone Patitas-Motor-I.A.bundle Patitas-Motor-I.A
cd Patitas-Motor-I.A
git status
git log --oneline --reverse
git remote -v
```

3. El `origin` del clon apuntará al archivo `.bundle`; **verifica esto antes de publicar**. Cambia `origin` para apuntar SOLO al repositorio nuevo:

```bash
git remote set-url origin https://github.com/Ramael-L/Motor_Patitas_I.A.git
git remote -v
git push -u origin main
```

El `git remote -v` debe mostrar exactamente `Patitas-Motor-I.A.git` en ambas líneas, NUNCA el repositorio original. Si el clon del bundle no tiene `main` como rama activa, ejecuta `git switch main` antes del push.

## Opción B: descargar solo el ZIP (sin historial)

Después de extraer el ZIP, entra en `Patitas-Motor-I.A/`. Ejecuta `git init -b main`, configura tu identidad local, `git add .`, `git commit -m "Publica Motor Patitas I.A v1.0"`, configura el remote del repositorio nuevo y sube. **Esta opción NO conserva los doce commits.**

## Comprobar

```bash
node demo.js
node pruebas/todo.js
git log --oneline --reverse
```

No empujes estos cambios a `Patitas-Motor` ni uses `git push --force`.

> El repositorio **ya fue creado** como `Motor_Patitas_I.A`. Este documento se conserva como guía de publicación para repetir el proceso.
