# Auditoría Ferroviaria — rescate GPS experimental 0.7.77
Fecha: 28/11/2026.

## Incidencia verificada y causa raíz
En 0.7.76, la función `ui()` del bloque `alertasCarteles0776Js` ejecutaba:
`const manual=el('restriction076')?.closest('section');`
y movía `manual` a `cartelesHerramientas0776` (Herramientas). Al buscar el **ancestro `section`** desde el control, según la estructura dinámica, terminaba seleccionando **`autoPanel0728`**, es decir el panel entero del GPS. Al quedar dentro de un `details` oculto en Herramientas, en GPS sólo se veían «En línea» y «Detenciones: registro manual de respaldo».

## Corrección aislada
- Rama: `prueba-rescate-gps-0777-20261128`. Archivo nuevo: `pruebas/gps-0777-rescate-gps-regresion.html` (publicado también en `main` como ruta experimental, sin sustituir 0.7.76 ni `index.html` estable).
- Se movió exclusivamente el bloque manual `cartelAuto0762` (que contiene `cartelesManual0733`) a Herramientas, nunca el panel GPS.
- Protección adicional `gpsRescate0777`: verifica que `autoPanel0728` vuelva a ser hijo directo de `main.wrap`, restaura visibilidad únicamente al entrar en pestaña GPS y retira estilos al salir. No borra datos ni crea auditorías.
- Conserva funciones experimentales de 0.7.75/0.7.76: secuencia GPS/carteles Aviso, Inicio y Fin con ventana chica/grande, estados «Lo vi», «No lo vi», «No pude controlarlo», cierre sin verificar; panel de detenciones de ensayo; gráfico de marcha H-21 multicolor 0.7.74.
- Conserva reparación del lector PDF del 28/11: deja de leer precauciones al comenzar «Ubicación de las cuadrillas de vía, artesanos y otros».
- Estable 0.7.22 intacta. No se subieron nombres de dotación, legajos, respaldos reales ni boletín reservado a GitHub.

## Regresión automatizada ejecutada realmente
Pruebas `tests/regresion-gps-0777.cjs` + workflow `.github/workflows/regresion-gps-0777.yml` en **Chromium headless** con ventana móvil de 400 px, fecha/zona Argentina. Datos exclusivamente sintéticos.
- Compara versión 0.7.74: GPS visible y botón inicio visible; 0.7.76: reproducido GPS anidado bajo `cartelesHerramientas0776`, invisible.
- Versión 0.7.77: navegación por Servicio, Dotación, GPS, Bases, Velocidades, Estadísticas, Informe, Herramientas y vuelta a GPS.
- En ambos accesos a GPS: panel hijo directo de main, visible con altura, botones de Inicio/Cierre/Respaldo existentes y visibles, cartelería 0776 presente, control manual dentro de Herramientas.
- Sin excepciones JavaScript al navegar.
- Importador documental sintético: 8 registros íntegros (6 velocidades y 2 clausuras PAN); trabajos no importados como precauciones; sin delimitador se detecta numeración repetida; duplicados genuinos siguen bloqueados.
- Verifica presencia de módulos del gráfico de marcha, almacenamiento, alertas y sintaxis de todos los scripts.
- **Resultado: 36/36 pruebas aprobadas.** Ejecución: https://github.com/joako2919/auditoria-ferroviaria/actions/runs/46173989205

## Alcance y límites
Las 36 pruebas **no verifican** GPS real en movimiento ni que las ventanas de carteles se disparen a las distancias correctas con la señal del celular, ni validan carga PDF real en Android, persistencia de una auditoría operativa completa o todas las regresiones históricas. NO publicar como estable ni distribuir entre inspectores sin cotejo y pruebas de campo.

## Continuidad
1. Probar en Chrome Android el enlace experimental de 0.7.77 con una auditoría nueva o de ensayo: visualizar y pulsar Inicio GPS; comprobar lectura y controles; no usar para decisiones operativas.
2. Cotejar importación del PDF oficial 28/11 y que no se alteró historial.
3. Registrar al desplazarse las ventanas pequeña/grande, su paso por PK y estados, y verificar cálculos reales y datos de prueba.
4. Incidencia pendiente: servicio regular demorado 3070 y trenes especiales numeración 200; además línea marrón punteada y limpieza de Informes, Estadísticas y Herramientas.
5. Mantener respaldo privado local y evitar refresco o cambio de versión en mitad de un recorrido antes de archivar.
