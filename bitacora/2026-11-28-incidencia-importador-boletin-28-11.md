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

## Corrección experimental publicada — 28/11/2026
- **Documento original revisado:** boletín oficial PDF del sábado 28/11/2026, una página. El encabezado **«UBICACIÓN DE LAS CUADRILLAS DE VÍA, ARTESANOS Y OTROS»** separa una tabla nueva con numeración propia 1–3, posterior a las precauciones 5 ascendentes y 3 descendentes.
- **Cambio:** el lector de la 0.7.76 interrumpe la extracción de precauciones al llegar a ese encabezado. Archivo `pruebas/gps-0776-carteles-doble-ventana-experimental.html`, `main`, commit `3afb889d14a637537032f1e7b1380658526b23fe`. No altera `index.html` estable ni el PDF.
- **Regresiones JavaScript con filas representativas:** (1) encabezado de cuadrillas presente → 8 registros, 6 velocidades, 2 PAN, 0 observados, numeración continua y lectura íntegra; (2) sin separador → repetición numérica detectada, lectura no íntegra; (3) número realmente duplicado en precauciones ascendentes → bloqueo conservado. **Las tres pruebas pasaron**.
- **Pendiente de validación real en el celular:** cargar el PDF original a través de pdf.js, confirmar 8 filas y fecha, inspeccionar vista previa, guardar localmente sólo después del cotejo, confirmar historial conservado y controles GPS sin falsas precauciones. Estas pruebas sintéticas NO equivalen a prueba integral de lectura real en Android.
- **Datos reservados:** no se subieron bases de dotación, nóminas ni respaldos JSON. Sólo el cambio de código y una descripción no nominativa.
