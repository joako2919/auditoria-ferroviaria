# Avance técnico 0.8.3 · 30/11/2026 · recuperación de GPS y semántica de carteles

## Alcance
- Corrección de seguimiento después de corte >25 segundos o recarga: nunca reconstruir horas GPS ausentes.
- Para reanclar **adelante** luego de un salto mayor a dos estaciones desde la última registrada, exigir recuperación habilitada, posición dentro del área de estación, precisión apropiada y al menos dos muestras consistentes separadas >=700 ms.
- Bloquear retrocesos espurios y continuaciones sin certeza de estación.
- Registrar el número de estaciones intermedias no cotejadas mediante un mensaje; **no crear movimientos ficticios**.
- Distinguir en cobertura de Informe/Estadísticas: "faltante declarado" (resultado explícito del inspector) y "no observado" (no evidencia física de ausencia).
- Cuando la auditoría tiene fecha válida y ningún boletín guardado coincide con ella, la selección documental devuelve null y no reutiliza un boletín de otro día.

## Comprobación
- Lectura en GitHub del HTML completo 0.8.3: 54 scripts JS revisados por sintaxis; ninguno dio error de compilación.
- Nueve verificaciones estáticas satisfactorias: secuencia GPS, controles de origen H21, cartelería, cotejo por fecha, impresiones.
- `tests/regresion-0830.cjs` incorpora comprobaciones nuevas para estos casos.
- **Pendiente**: resultado Chromium/Actions y pruebas con interacción, fotos de terreno, informe A4 exhaustivo, velocidades H21 y PAN/trabajos/transporte.

## Advertencia
Esta candidata no está aprobada para circulación real. La versión 0.8.0 main y las otras ramas permanecen intocadas; los cambios se realizaron solo en `pruebas/auditoria-0830-cierre-integral-experimental.html`.
