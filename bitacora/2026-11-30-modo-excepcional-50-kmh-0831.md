# Requerimiento adicional 30/11/2026 — modo excepcional 50 km/h

## Origen y alcance
El auditor informa disposiciones de Transporte/circulación de Ferrovías por resguardo ante condiciones térmicas de la vía. Durante la vigencia de la disposición se requiere concentrar la auditoría exclusivamente en velocidad GPS y constatación de cartelería. Las diferencias de horarios, llegadas, partidas, adelantos y retrasos H21 quedan **suspendidas durante ese período**: la restricción altera la marcha planificada.

La temperatura de 50 °C en la vía fue referida por el auditor como criterio de las tablas de la empresa, pero **no se valida ni detecta automáticamente**. El auditor aportará las tablas oficiales, y los límites de PK **no están definidos** en esta versión. Los tramos mencionados tentativamente (0–11, 11–29, 29–45, 45–54 km) no están incorporados ni se presentan como límites oficiales.

## Implementación experimental en 0.8.3
- Panel visible en GPS con botón **Activar modo excepcional 50 km/h**, y botón para finalizar y volver al H21.
- Solo activación humana explícita con una referencia de la disposición, auditoría iniciada y doble confirmación; no cambia automáticamente por temperatura.
- Estado guardado como `modo50_0831` dentro de `auditoria_bn_0728_sesion`, conservando por servicio una lista de transiciones, referencia de instrucciones, hora, y techo general 50 km/h. No se modifica la definición de H21, ni se borran registros anteriores.
- Sin nuevas marcas automáticas de estaciones ni movimientos horarios H21 durante el modo. Se bloquea también el registro manual del movimiento H21.
- Se suspende detección auxiliar de detenciones fuera de estación durante el modo. Captura GPS de velocidad y cotejo de carteles siguen operativos.
- Historial de velocidades: muestras del modo marcadas `modo50:true` y techo `lc:50`; línea violeta punteada general, H21 horario sin comparación durante el modo, referencias permanentes/provisorias más restrictivas aplicables solo cuando PK y documentación lo permiten.
- Tres lecturas GPS consecutivas de alta precisión que superen la referencia aplicable generan una **observación pendiente de verificación**, nunca una infracción certificada. No inferir ausencia de carteles por GPS.
- Estadísticas y resumen A4 identifican modalidad excepcional, referencias, conteos de muestras e indicios no verificados. Históricos normales se conservan separados.
- Para regresar al modo ordinario es necesaria referencia de levantamiento/nueva instrucción y confirmación. No reconstruye horarios no observados.

## Regresión y seguridad
- Rama `experimental-0830-cierre-integral-20261130`, archivo `pruebas/auditoria-0830-cierre-integral-experimental.html`; `main/index.html` sin modificar.
- Pruebas Chromium agregadas para activación/denegación, bloqueo de movimientos GPS/manual, conservación de historial y reactivación ordinaria. **Registrar el resultado exacto de CI al quedar confirmado**.
- El sistema es de auditoría y registro: **no determina órdenes de marcha ni reemplaza el itinerario, boletines, comunicaciones oficiales, indicaciones de Transporte o el RITO**. Las restricciones inferiores a 50 km/h siguen vigentes.
- Antes de uso real: validar visualmente teléfono, verificar tablas oficiales de tramos por temperatura y orden concreta; respaldo local previo.
