# COURT ELITE 7.1

## Novedad principal: partido arcade 3 contra 3
- Se reemplazó el minijuego de tiro aislado por un partido arcade de media cancha completa.
- Controlas a un jugador; dos compañeros y tres rivales se mueven con lógica automática.
- Movimiento con WASD/flechas en PC y cruceta táctil en móvil.
- Acciones: tirar, pasar y robar. Los tiros cercanos valen 2 y los lejanos 3.
- El rival también ataca y anota; hay reloj, marcador, pausas y tres duraciones.
- El resultado final se guarda en el historial de partidos y se conserva el récord local.

## Compatibilidad y datos
- Se conserva la clave local `courtEliteData_v1`.
- Se mantienen los módulos de perfil, entrenamientos, partidos, tiros, equipos, objetivos, torneos, carrera, jugadores, estadísticas, recompensas y respaldo.
- Se mantienen los registros existentes; exporta un JSON antes de actualizar como precaución.
- No se borran datos ni se reinicia el perfil durante la actualización.

## Sobre el modo 3D y online
- El partido nuevo es 2D arcade jugable.
- La segunda experiencia sigue siendo una práctica visual en perspectiva 2.5D; no es todavía un videojuego 3D poligonal con modelos 3D.
- El centro online sigue siendo local/preparado. El multijugador real requiere servidor, autenticación, base de datos y sincronización en tiempo real.

## Instalación
1. Exporta un respaldo desde Datos y respaldo.
2. Sube `index.html`, `manifest.json`, `sw.js` e `icon.svg` juntos a la carpeta raíz del sitio.
3. Publica mediante HTTPS.
4. Cierra y vuelve a abrir la PWA o recarga el sitio para que se active la caché `court-elite-v7-1`.

Los datos se guardan en el navegador de cada dispositivo; todavía no hay sincronización en la nube.


## Corrección 7.1.1 — pantalla de inicio
Se corrigieron llamadas a renderizadores de secciones que no estaban definidos y que provocaban un error JavaScript durante renderAll(), impidiendo que se ejecutara startExperience() y dejando el splash visible indefinidamente. Se añadió compatibilidad segura para esas secciones y se actualizó el nombre de caché del service worker para forzar la descarga de los archivos corregidos. La clave de datos courtEliteData_v1 se mantiene.
