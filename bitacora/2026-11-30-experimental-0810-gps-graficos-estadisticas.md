# Auditoría de Circulación Ferroviaria — 0.8.1 experimental
**Fecha:** 30/11/2026
**Objetivo:** crear una versión separada para prueba en celular el 01/12/2026, sin reemplazar la base 0.8.0 ni volver a ejecutar trabajos ya consolidados.

## Versión y acceso
- Estable de referencia y ruta habitual: `index.html` (0.8.0), preservado intacto.
- Candidata experimental: `pruebas/auditoria-0810-gps-graficos-alertas-experimental.html`.
- Rama de trabajo: `experimental-0810-gps-graficos-alertas-20261130`.
- Enlace Pages experimental: https://joako2919.github.io/auditoria-ferroviaria/pruebas/auditoria-0810-gps-graficos-alertas-experimental.html
- Script de regresión: `tests/regresion-0810.cjs`, ejecutable con Node 22.

## Mejoras incorporadas con respecto a 0.8.0
1. **Sentido en gráficos:** `ordered076()` prioriza el sentido guardado de la auditoría activa (ascendente o descendente). El selector fuera de la sesión no invierte el diagrama.
2. **Diagrama H21 y marcha real:** se recuperó la variante experimental 0.7.81, con referencia H21 gris punteada y datos reales coloreados (celeste, verde, naranja, rojo y aros violetas) en función del desvío registrado; se muestrean etiquetas superiores para reducir solapamientos. No se conectan estaciones sin marca contigua.
3. **Estadística y resumen de carteles:** se muestran separadamente los estados `no_observado` y `no_controlado/sin_verificar`, sin contarlos como cartel físicamente ausente. Se conserva el filtro por auditoría.
4. **Alertas de carteles:** el aviso ampliado exige precisión kilométrica suficiente (no se activa como grande cuando `impreciso`); un salto de PK estimado superior a 300 m cancela la visualización y limpia las alertas pendientes de esa serie para evitar cierres inferidos a partir del salto. El inspector mantiene control manual.
5. **GPS solo lectura:** un panel informa edad de última muestra GPS, precisión disponible, servicio y sentido de la sesión. No crea estaciones ficticias ni escribe datos.

## Regresión focalizada
- 22 de 22 pruebas sintéticas aprobadas en el ejecutor JavaScript durante la preparación, incluyendo compilación de 52 bloques JavaScript de la candidata, interpretación del gráfico con cuatro estaciones sintéticas, trazado punteado H21 y colores reales, exclusión de otro servicio, conservación de importadores, bases y registros, y presencia de defensas de alertas.
- Script guardado: `node tests/regresion-0810.cjs`.
- Se mantienen los antecedentes de 0.7.80 RC (52 de 52 en Chromium simulado) y 0.8.0 (importación sintética 8/8). No repetirlos como si fuesen pruebas nuevas de 0.8.1.
- **No consta prueba completa de 0.8.1 con Chromium de dispositivo real ni GPS a bordo.** El hecho de guardar y verificar el HTML no significa validación operacional.

## Comprobaciones de campo pendientes (01/12)
- Confirmar que los seis módulos se abren en móvil sin alterar la base local de dotación, señales o precauciones.
- Iniciar un servicio de prueba nuevo, primero exportando respaldo JSON integral. Verificar sentido descendente desde Villa Rosa hacia Retiro y continuidad del reconocimiento posterior a Tierras Altas, sin interpolar segmentos sin GPS.
- Comprobar marcha H21 punteada y real multicolor en vista pequeña y ampliada, con las 23 estaciones y horarios correctos cuando haya datos suficientes.
- Comprobar ante GPS impreciso/PK saltado que el aviso ampliado no bloquee pantalla ni marque carteles como ausentes; confirmar únicamente lo observado visualmente.
- Revisar conteos de carteles no observados/no controlados y diferenciar 'sin datos' de cumplimiento.
- Registrar resultados, capturas, incidencias y respaldo; no declarar estable la 0.8.1 hasta su revisión.

## Seguridad y reversión
- No se incluyeron nóminas reales ni respaldo JSON en el repositorio.
- **Pages estable sigue en 0.8.0.** Para volver, abrir https://joako2919.github.io/auditoria-ferroviaria/
- La ruta experimental comparte origen de navegador con la estable y puede leer los mismos datos de `localStorage`; se requiere respaldo antes de ensayos de escritura, evitar dos auditorías simultáneas y no borrar datos del sitio ni cache sin respaldo.
- Alertas y posición por GPS son asistencias de auditoría, no certificación de seguridad ferroviaria o verificación física de cartel.
