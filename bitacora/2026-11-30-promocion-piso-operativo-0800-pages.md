# 30/11/2026 — Promoción de nuevo piso operativo 0.8.0 a GitHub Pages

## Pedido del auditor
Reemplazar la 0.7.22 como referencia operativa desactualizada, consolidando lo ya probado y aprobado; continuar mejoras en rutas experimentales, evitando repetir pruebas cerradas de importadores y legajos.

## Cambio realizado
- Rama fuente: `validacion-dotacion-0800-20261130`, commit `6b0283789ce517a1f745ba337ff2ccec08d37d8e`.
- Rama `main` actualizada por avance rápido, conservando el archivo histórico `archivo/index-0722-historico-20261130.html` y la candidata `estable/auditoria-0800-base-operativa.html`.
- Reemplazado `index.html` en `main` por el contenido **exacto** de la candidata 0.8.0, commit `5745e26271b306c9d95eb8e687aca756769fbf5b`.
- Verificación posterior mediante GitHub: SHA del blob `index.html` = SHA de `estable/auditoria-0800-base-operativa.html` = `db822565e73f284c61560ed6dd65d2bb9cd22785`; coincidencia de contenido completa.
- Enlace de acceso: https://joako2919.github.io/auditoria-ferroviaria/

## Evidencia preexistente (no repetir como si fuese nueva)
- 0.7.80 RC: 52/52 pruebas automatizadas reportadas en bitácora y workflow; corresponden a DOM/Chromium simulado, no a circulación en campo.
- Importador 0.8.0: 8/8 pruebas **sintéticas** reportadas y script guardado; no implican ensayo de XLSX/PDF real en celular.
- Comparación directa de archivos 0.7.80 RC y 0.8.0: igual número de líneas (5343) y únicamente cambios de identificación visible en las líneas 1 y 363; comportamiento funcional equivalente.
- La 0.7.81 incluye modificaciones experimentales en gráficos y no fue integrada a 0.8.0.

## Alcance y advertencias
- La 0.8.0 se establece como **piso operativo consolidado**, sin afirmar que todos los módulos estén técnicamente validados en tren real.
- GPS, carteles y gráficos quedan sujetos a las verificaciones de campo ya documentadas; controles manuales y documentos ferroviarios oficiales prevalecen en el uso operativo.
- No se publicó ningún archivo con legajos reales, respaldos JSON o información privada del auditor.
- La actualización en GitHub no implica cargar, migrar o borrar los datos de almacenamiento local del teléfono. Mismo origen Pages: preservar respaldos; no limpiar caché/datos del sitio antes de resguardar.
- Falta confirmar propagación de GitHub Pages y apertura/identificación visible en dispositivo real.

## Continuidad
- Avanzar con nuevas mejoras en ramas y pruebas aisladas; registrar pruebas y diffs, realizar regresiones focalizadas, y promover solo mejoras aprobadas.
- Mantener una ruta de reversión con el HTML histórico 0.7.22 y la candidata 0.8.0 inmutable.

## Verificación visual en Android (captura del auditor, 30/11/2026 13:33)
- El usuario abrió el enlace principal de GitHub Pages en Chrome Android; la cabecera muestra «Belgrano Norte · BASE OPERATIVA 0.8.0 · GPS y carteles en validación». Se confirma propagación visible de la nueva versión en su dispositivo.
- En la pestaña Bases se muestran totales locales existentes: 390 personal, 177 señales P, 6 precauciones PDF; boletín visible del 28/11/2026 con 6 velocidades y 2 avisos PAN. Esto acredita presencia visible de datos y no una verificación de integridad de todos los registros/historial.
- Interfaz: persiste tarjeta «En línea» al pie; persisten accesos a Informe y Herramientas además de los seis módulos principales. Registrar para una próxima mejora visual aislada, sin alterar el piso 0.8.0 publicado por este motivo.
- No volver a importar legajos o señales que ya aparecen cargados y no limpiar los datos del sitio.
