# Avance matutino 01/12/2026 — candidata 0.8.3 experimental

## Punto de partida
Se retoma el cierre nocturno `bitacora/2026-11-30-cierre-jornada-chats-09-12-y-plan-0112-083.md`. No se reimportaron H21, dotación, señales ni boletín y no se modificaron registros privados.

## Cambios confirmados en HTML experimental
- Indicador **violeta histórico**: en dashboard, resúmenes históricos y cálculos de consulta solo se cuentan alertas realmente persistidas para el ID de auditoría; una demora roja mayor de +5:00 sin entrada de alerta violeta no se convierte por sí sola en otra alerta histórica. No se cambian los registros originales.
- **Informe A4**: `preparePrint0720()` fuerza actualización del resumen integral y del anexo documental asociado al servicio antes de llamar a `window.print()`. Evita confiar exclusivamente en los intervalos de refresco anteriores.
- **Gráficos ampliados**: controles de apertura/cierre y secciones Marcha y H21, Velocidad GPS y horarios evaluados en regresión Chromium; permanece la necesidad de mirar los gráficos reales del 3112 en el Samsung para verificar escalas, leyendas, tramos multicolor y discontinuidades.

## Evidencia exacta
- Rama `experimental-0830-cierre-integral-20261130` y HTML `pruebas/auditoria-0830-cierre-integral-experimental.html`.
- Commit experimental: `ed23e89172f4c01e4be82476879d2dde562de236`.
- CI Chromium: workflow `46637010993`, job `142606074665`: **94/94 pruebas aprobadas, 0 fallidas**; datos sintéticos, viewport móvil.
- Archivo HTML exacto publicado aisladamente en `main/pruebas/`, commit `14f8d1732beb0295d3dae33ca27add310c2b47e7`. Blob `e1efb27d03433a2f5b75c245e79296c7fceec7c0`.
- **Estable `main/index.html` 0.8.0 intacta**, sin promoción. Respaldo integral JSON confirmado y guardado privadamente en el Samsung desde 30/11.

## Próxima comprobación en Samsung (no afirmarla completada)
1. Abrir la misma URL experimental y actualizar una vez la página. Verificar cabecera **0.8.3**.
2. Estadísticas → Gráficos → Ver gráficos ampliados. Inspeccionar H21 teórico punteado y marcha real por colores, velocidad GPS por tramos y referencias permanente/provisoria, no unir cortes; capturas normales individuales de marcha y velocidad.
3. Informe → comprobar portada con tren **3112 / 28-11-2026**, seis movimientos H21, una detención de 21 s, cartel no controlado, 619 muestras GPS, fuentes documentales y boletín de su fecha. Utilizar vista previa A4 o guardar PDF local, evitando publicar datos reales.
4. Bases y Velocidades: **no validar automáticamente** PDF del 28/11 para auditoría del 01/12. Control manual y cotejo documental obligatorio.
5. Luego prueba de tren experimental con nuevos registros por ID de servicio, GPS y controles manuales. Puntos críticos: reconocimiento de 23 estaciones, recuperación tras Tierras Altas, interrupción / segundo plano, Aviso–Inicio–Fin, precisión y dirección de circulación.

**Limitación:** 94/94 no acredita integridad operativa de GPS ni observación física. No declarar `0.8.3` estable hasta prueba de campo y aceptación del auditor. No compartir JSON, nóminas, boletines restringidos ni datos de tripulación por GitHub público.
