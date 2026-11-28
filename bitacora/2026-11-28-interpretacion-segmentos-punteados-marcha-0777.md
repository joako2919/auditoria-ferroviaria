# 28/11/2026 — Interpretación del segmento verde punteado en Marcha y H-21 (0.7.77)

**Reporte de campo:** captura aproximadamente 15:45; el inspector identifica una línea verde punteada entre puntos verdes en la vista ampliada del gráfico de marcha y plantea que indica falta de registro GPS/progresiva.

**Código examinado:** función `renderFocus0755()` de `pruebas/gps-0777-rescate-gps-regresion.html`. La marcha real se genera a partir de `records076` con `kind==='movimiento076'`, agrupados por estación. Entre dos movimientos existentes, el segmento es punteado `stroke-dasharray='5 7'` únicamente cuando la diferencia de índices de estaciones supera 1 (`i2-i1>1`). La marcha teórica H-21 usa trazado gris punteado `stroke-dasharray='7 5'`. El color del segmento se asigna por la demora observada en el movimiento de destino (verde si diferencia entre 0 y +180 s). El código no infiere un PK continuo a partir de este trazado.

**Conclusión técnica:** segmento verde punteado = **falta una o más marcas de movimiento de estación intermedia**; puede deberse a ausencia, imprecisión o interrupción del GPS, a falta de reconocimiento automático u otra incidencia en el registro. **No prueba pérdida total de GPS ni determina qué PK faltó**. No interpolar horarios ni falsificar registros.

**Pendiente:** mejorar leyenda del gráfico para distinguir «salto por estaciones sin marca» de «pérdida de señal GPS realmente detectada» y agregar diagnóstico de eventos GPS/PK por intervalo cuando el historial disponible lo permita. Probar en Android y preservar la codificación celeste/verde/naranja/rojo/violeta, sin alterar la versión estable ni la auditoría en curso.
