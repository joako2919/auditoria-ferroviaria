# 0.8.3 · Cierre de informe A4 y regresión 68/68 — 30/11/2026

## Evidencia CI
- GitHub Actions workflow run: `46536559873`; job Chromium `142263913928`; ejecución de test base commit `2a368a988a68b1a448d66c8d3ff007526a0323f4`.
- **68/68 comprobaciones aprobadas, 0 fallas.** Datos sintéticos. Resultado posterior a corregir dos fallas de ensayo y un defecto de aislamiento por ID en la función de detalle A4.

## Mejoras incorporadas
1. Portada `preparePrint0720()` utiliza datos de la **ficha real de auditoría** (tren, fecha, ID, origen/destino, dotación) y no campos editables del formulario que pueden corresponder a otro servicio. Registra estado del modo 50.
2. Nuevo panel de detalle `informeDetalle0833`: movimientos H21, carteles visuales, resultados, PK y fuente, muestras GPS de velocidad, máximo no certificado, cambios de modo excepcional, observaciones GPS sin verificar.
3. Doble aislamiento por `auditId`: tanto el módulo que prepara el informe como el propio generador `build()` filtran movimientos y eventos para impedir mezcla de servicios.
4. Se incorporaron 4 controles de regresión de A4 a los 64 ya aprobados.

## Riesgos/puntos abiertos
- Las pruebas sintéticas no sustituyen una prueba real de impresión en Samsung, PDF A4 con registros extensos o inspección visual de carteles.
- La presentación de velocidad máxima GPS **no certifica infracción**.
- Quedan pendientes GPS real en segundo plano/tras Tierras Altas, carteles aviso-inicio-fin contra PK de boletines vigentes, trabajos de 24 h, indicaciones de Transporte, usabilidad y los cuatro tramos térmicos oficiales aún sin confirmar.
- El módulo informa pero **no controla la circulación del tren**.
- No se alteró la versión publicada `main/index.html`; trabajo solamente en el HTML experimental de `pruebas/`.
