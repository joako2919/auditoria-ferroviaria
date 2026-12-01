# 01/12/2026 — Gráfico de velocidad: referencia 50 km/h naranja punteada — 0.8.3

## Pedido
Inspector solicita visualizar en el gráfico de velocidad una línea **naranja punteada a 50 km/h** al activar manualmente una disposición de Transporte relacionada con la temperatura elevada de vía; preservar el gráfico GPS y las referencias H21 permanente y precauciones provisorias.

## Cambios técnicos en 0.8.3 experimental
- Línea naranja punteada en el gráfico de velocidades compacto (`dibujarVel0835`) y ampliado (`plotSpeed`), alimentada por el campo `lc:50` **solo en las muestras guardadas durante el modo excepcional activado** por el auditor.
- Se distingue de la línea provisoria **marrón punteada** del boletín y de la velocidad permanente H21 (negro punteado). Las restricciones menores, cuando estén debidamente cotejadas, no desaparecen.
- El gráfico ampliado incorpora escala mínima de 60 km/h para incluir claramente la referencia de 50; leyenda y texto con cantidad de muestras de modo excepcional y advertencia de interpretación.
- Si el inspector activa la orden antes de que lleguen muestras GPS, se muestra una referencia naranja **ilustrativa claramente rotulada**, sin inventar puntos kilométricos ni timestamps.
- No se extiende el tramo naranja a muestras anteriores, fuera del modo o tras su desactivación. El gráfico sigue siendo registro de auditoría y no sistema de seguridad operativa.
- El módulo modo 50 existente requiere **activación humana expresa** y referencia de disposición, vincula períodos al servicio, suspende únicamente comparaciones horarias H21 mientras está activo; no se activa por temperatura GPS ni por detección automática.

## Tramos/temperatura pendientes
El auditor recordó como referencia preliminar **PK 0–11 km** y **PK 11–29 km**. **No se incorporan como tramos oficiales ni se establecen límites por PK** hasta recibir y verificar la tabla oficial y las órdenes de aplicación, con fecha, vía, dirección, alcance, criterio de temperatura y levantamiento. La referencia visual de 50 km/h no certifica que el techo sea aplicable a todos los PK de la traza.

## Regresión y despliegue
- Rama experimental `experimental-0830-cierre-integral-20261130`; commit `30c9e2abe5558fc275856d6f8494876b4ecf2507`.
- GitHub Actions workflow `46644587280`, job `142632328141`: **100/100 verificaciones aprobadas; 0 fallidas** (Chromium sintético).
- Pruebas nuevas: trazo naranja en gráfico compacto/ampliado, no extrapolación a lecturas fuera del modo, indicador del modo antes de la primera muestra.
- Publicación aislada en `main/pruebas/auditoria-0830-cierre-integral-experimental.html`, commit `952a76daffe25e9fc5441f202e3ce963eb4baf5d`, blob `46cb056d09acebe8757be2a13a95b20d26c5badc`.
- `main/index.html` **0.8.0 estable sin modificar**; no se alteraron datos locales ni respaldos.

## Verificaciones siguientes
1. Abrir 0.8.3 en Samsung, comprobar gráfico de velocidades con auditoría antigua (sin naranja ficticia) y, en prueba controlada sin tráfico de datos reales, indicador naranja cuando modo 50 esté activo.
2. Revisar Informe A4, boletines y sucesivas precauciones.
3. Cuando se reciba la tabla oficial, modelar segmentos por PK y por vía, considerando condiciones de aplicación y precauciones inferiores. Repetir regresiones.
4. Prueba física con inspector, boletín vigente y medios manuales de respaldo; no inferir infracción ni indicar órdenes de marcha.
