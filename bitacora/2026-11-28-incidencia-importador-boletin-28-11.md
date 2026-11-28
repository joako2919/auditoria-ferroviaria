# Incidencia: importador PDF del boletín del 28/11/2026 — versión 0.7.76

**Estado:** diagnóstico técnico confirmado en código; cotejo documental y corrección pendientes. **No** se alteró el HTML ni la base local.

## Síntoma en prueba del celular
Vista previa: 11 filas; 6 velocidades; 2 clausuras PAN; 3 observadas (lubricación de cambios). El sistema muestra «LECTURA INCOMPLETA: faltan números de fila (Numeraciones repetidas en vía descendente) o un sentido» y evita guardar. Continúa el historial del boletín 27/11, cuya vigencia actual NO está confirmada.

## Causa en código
En `parseBulletin079` se acumula `sections[direction].push(numero)` para **todas** las filas sin distinguir tipo/tabla/subsección; luego `seen.size!==nums.length` considera duplicada cualquier numeración repetida por sentido y bloquea toda la importación.

La vista previa muestra números descendentes 1, 2, 3 en precauciones y PAN y nuevamente 1, 2, 3 en trabajos de lubricación (registros observados). Esto explica mecánicamente el diagnóstico sin demostrar que el PDF oficial sea correcto o que la numeración deba reiniciarse allí.

## Criterios de solución
1. Solicitar/cotejar el PDF oficial completo para identificar encabezados reales de tabla y separación entre precauciones, clausuras y trabajos.
2. Analizar numeración **por sección documental real**, no exclusivamente por sentido ni únicamente por clase inferida; conservar alerta si hay auténtico duplicado o fila ausente.
3. Mantener trabajos de lubricación, instrucciones y demás textos no clasificados **fuera** de controles automáticos GPS y fuera de los conteos de velocidades, sin eliminarlos de la vista documental.
4. Conservar bloqueo de guardado ante extracción no confiable; eventualmente ofrecer archivado documental separado y **sin habilitación operativa**, claramente diferenciado de guardar precauciones validadas.
5. Ensayar con PDFs sintéticos en ambos sentidos, reinicio legítimo de numeración, duplicados reales, faltantes, cambios de sección, y archivos malformados; validar contra PDF oficial.
6. Conservar intactos respaldos, historial local, confidencialidad y versión estable 0.7.22. Publicar eventual corrección únicamente en rama experimental después de cotejo.

**Para auditoría de hoy:** no forzar guardado ni usar el boletín 27/11 como acreditación de vigencia para 28/11. Cotejar precauciones con documento oficial vigente por vías operativas autorizadas; la funcionalidad automática con boletín 28/11 aún no está habilitada.
