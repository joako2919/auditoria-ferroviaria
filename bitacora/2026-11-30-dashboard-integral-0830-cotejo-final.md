# 0.8.3 — Cotejo del dashboard integral (30/11/2026)

## Evidencia de código
Revisado el archivo `pruebas/auditoria-0830-cierre-integral-experimental.html` en la rama experimental. Incluye `dashboardIntegral0836Css`, `dashboardIntegral0836Js`, la función `snapshot` acotada a `auditId`, tablero legible en móvil, barras de H21, cartelería, velocidades GPS, detenciones y cortes, y `informeIntegral0836` para A4. No modificar `main/index.html` (0.8.0).

## Revisión requerida antes de cerrar
1. Añadir cobertura H21 % = movimientos con comparativo H21 / movimientos reales; si no hay datos mostrar 'Sin movimientos' en lugar de 0%.
2. Añadir cobertura GPS % = muestras clasificadas con cotejo confiable / todas las muestras registradas; si no hay muestras mostrar 'Sin muestras'. No confundir con cumplimiento reglamentario.
3. Mostrar ambos indicadores en tablero y resumen A4, con salvedad documental.
4. Revisar categorías de novedad y duración en la fuente real: los registros deben coincidir con eventos existentes, sin inventar campos.
5. Validar que se filtra por `auditId` en servicio, carteles, detenciones y gráficos, en transición entre dos servicios.
6. Contrastar conteos de aviso/inicio/fin frente al boletín, sentido, vía y PK; 'no observado' nunca debe mostrarse como 'faltante declarado'.
7. Probar impresión A4 y pantalla Samsung S22, 390x844, datos largos y ausencia de GPS.
8. Correr regresión Chromium y auditoría en terreno antes de marcar estable 0.8.3.

## Alcance de esta entrada
Esta bitácora registra el cotejo técnico y los criterios pendientes. **No afirma haber integrado nuevos porcentajes ni validado GPS de campo.** La modificación automática del HTML no pudo confirmarse en esta sesión; se conserva intacta la candidata experimental y la estable.
