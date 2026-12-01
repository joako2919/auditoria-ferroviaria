# 0.8.3 — Velocidades y gráfico GPS por segmentos (86/86)

**Fecha de desarrollo:** 30/11/2026; regresión registrada por GitHub Actions el 01/12/2026 UTC.

## Integración realizada
- Reemplazada línea GPS monocolor por segmentos diferenciados según **evidencia documental**, sin calificar automáticamente infracciones: verde dentro de referencia, naranja revisión por posible superación leve (hasta +5 km/h), rojo posible superación mayor y celeste cuando no hay cotejo confiable. Los umbrales visuales son criterios experimentales, no tolerancias reglamentarias.
- El gráfico conserva referencias diferenciadas: H21 velocidad permanente, boletín provisorio cotejado, techo general 50 km/h y límite efectivo estimado más restrictivo.
- Comparación documentada exige sentido válido, GPS precisión ≤25 m, PK estimado con precisión ≤100 m y, para boletín, cotejo de vigencia vinculado a la auditoría.
- Las líneas no conectan intervalos >20 s, cambios de modo 50/normal ni saltos de PK estimado >300 m cuando ambos PK son confiables. No se interpolan mediciones.
- El gráfico se restaura al cargar el navegador desde el historial específico del `auditId`.
- Resumen legible debajo del gráfico con conteos de lecturas por categoría, cortes GPS y modo excepcional.
- Si existe velocidad GPS pero no PK confiable, la muestra se conserva **sin cotejo documental** y sin imputar infracción ni límite.
- Las bases/documentos y registros históricos permanecen intactos; cambios restringidos a la candidata 0.8.3.

## Pruebas de regresión
- GitHub Actions: workflow `46546080492`, job `142297043649`, commit pruebas `5fc1c080defe8be85ebae17c32e952fb3cc2bd82`.
- **86 controles / 86 aprobados / 0 fallas**.
- Se comprobaron clasificación, sumatoria, colores verde/naranja/rojo, discontinuidad ante corte o cambio de modo, leyendas H21/boletín/50/límite efectivo y conservación de velocidad sin PK.
- Ensayos automatizados en Chromium con datos sintéticos. **No verifican velocidad real de un tren ni la validez operativa de las referencias**.

## Pendientes
1. Prueba real móvil GPS y boletines vigentes; contrastación con PK y fuentes oficiales.
2. Confirmar tablas termométricas de vía y condiciones por disposición de Transporte, todavía **sin PK oficiales cargados**.
3. Revisión de gráficos en pantalla pequeña con datos extensos; no declarar cumplimiento ni exceso de velocidad por colores GPS.
4. Dashboard integral con velocidad permanente/provisoria y cortes; informe A4 extensivo.
5. Trabajos de 24 horas, disposiciones de Transporte, respaldo/restauración.

`main/index.html` y la versión estable publicada no se deben modificar hasta aprobación y regresión.
