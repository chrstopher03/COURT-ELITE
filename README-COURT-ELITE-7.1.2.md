# COURT ELITE 7.1.2

## Ajustes de jugabilidad del arcade 3 contra 3
- Corregida la recepción del pase: el compañero que recibe conserva la posesión y puede lanzar con el botón TIRAR.
- Corregida la selección del jugador que lleva el balón al lanzar.
- El indicador de posesión distingue entre tu equipo, el rival y balón suelto.
- Mejorados los controles táctiles: mantienen la dirección mientras se pulsa y se liberan al soltar o perder el foco.
- Actualizada la caché del service worker para instalar esta revisión.

## Actualización
1. Haz una copia de seguridad desde Datos y respaldo.
2. Sustituye los archivos de la versión anterior por los incluidos aquí: `index.html`, `manifest.json`, `sw.js` e `icon.svg`.
3. Publica los archivos juntos en la misma carpeta HTTPS.
4. Cierra COURT ELITE y vuelve a abrirla; si sigue mostrando la versión anterior, recarga el sitio con Ctrl+Shift+R.

Se conserva la clave local `courtEliteData_v1`; esta actualización no reinicia el perfil ni los registros.

## Validación
Se comprobó la sintaxis JavaScript con Node.js. No se pudo completar una prueba interactiva en un navegador real ni en el dispositivo del usuario, por lo que conviene verificar los controles en PC y móvil después de actualizar.
