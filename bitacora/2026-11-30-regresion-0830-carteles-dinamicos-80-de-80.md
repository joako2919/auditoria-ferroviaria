# 0.8.3 — pruebas dinámicas Aviso / Inicio / Fin, ambos sentidos
**Fecha de trabajo:** 30 de noviembre de 2026 (CI finalizó 1 de diciembre en UTC).

## Evidencia técnica
- Rama `experimental-0830-cierre-integral-20261130`.
- Workflow GitHub Actions `46544456636`, job `142291373280`; commit de las pruebas `6a32bac4ba01ca25e382687b50ac8bce04ad29e4`.
- **80/80 aprobadas, 0 fallidas**. Regresión ejecutada en Chromium móvil con muestras GPS/PK sintéticas.
- Código publicado en rama experimental, `main/index.html` permanece fuera de esta modificación.

## Diez pruebas nuevas
1. Ascendente: aparecen las tres etapas desde posiciones nominales próximas al PK teórico.
2. Ascendente: se registran Aviso, Inicio y Fin en orden.
3. Ascendente: estados `correcto`, `no_observado`, `no_controlado` permanecen diferenciados.
4. Ascendente: repetir una misma posición no duplica el registro.
5–8. Los mismos cuatro casos en sentido descendente.
9. Salto de PK >300 m dispara protección contra inferir presencia/ausencia de carteles.
10. Lecturas GPS obsoletas (>12 s) o imprecisas (>25 m) no generan controles automáticos.

## Nota sobre el alcance
Se comprobaron disparadores y confirmaciones en la interfaz usando un boletín ficticio y posiciones estimadas simuladas. **No es una prueba con el GPS real del teléfono, la documentación vigente ni carteles físicos**. La aplicación no debe decidir la circulación ni inferir que faltaba un cartel por ausencia de observación.

## Próximos pendientes
- Ensayos con boletines reales validados y precisión PK sobre el recorrido.
- Grafismo integral de velocidades y color de tramos, control de referencias inferiores a 50 km/h.
- Trabajos de 24 horas, disposiciones de Transporte, y tablas oficiales térmicas.
- Recuperación/restauración de datos reales y pruebas móviles con copia de respaldo.
