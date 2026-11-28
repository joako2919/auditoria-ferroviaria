# 28/11/2026 — Diagnóstico reservado en origen, resumen técnico público SIN datos sensibles

**Fuente:** respaldo JSON local recibido del inspector. El archivo original se analizó localmente y **NO se subió a GitHub**. Este documento no incorpora nombres, legajos, dotaciones, coordenadas, datos de personal, observaciones privadas ni el respaldo íntegro.

## Alcance del respaldo
- Metadato interno del respaldo: `version: 0.7.74`. Su nombre externo alude a otra versión y la prueba utilizó la 0.7.77; por tanto **NO inferir con certeza la versión de ejecución** sin revisar la rutina exportadora.
- Fecha: 28/11/2026. Servicio 3071, sentido ascendente, auditoría con destino programado Grand Bourg y cierre realizado previamente en Boulogne Sur Mer.
- De Retiro a Boulogne Sur Mer: **8 de 10** estaciones del tramo tienen movimientos automáticos registrados. **Ciudad Universitaria y Munro carecen de marca**. El punteado verde del gráfico se explica por salto de índices de estación, no por comprobación directa de falta de señal en todo el intervalo.
- **341 muestras** GPS de velocidad en el historial de la sesión. **4 eventos GPS_LOST** con duraciones registradas de 13, 56, 39 y 28 s (**136 s en total**), y sus correspondientes restauraciones. El historial de velocidades contiene **6 huecos de más de 25 s**, incluido uno de unos 208 s; no equiparar íntegramente huecos de velocidad y cortes GPS.
- **Boletín 28/11 presente en respaldo:** 8 registros (6 restricciones de velocidad, 2 clausuras PAN). No atribuir falta de ventanas a ausencia del PDF.
- **Techo provisional (`lp`):** 1 de 341 muestras no nulas; 340 nulas. La única muestra con límite (40 km/h) corresponde a un tramo documental muy corto, con estimación de PK de **±468 m**, frente a GPS posicional de ~4 m. Esto **NO** permite acreditar cumplimiento en el tramo. Un punto aislado no produce segmento marrón punteado continuo.
- **Calidad de PK:** 50 de 341 muestras cumplen conjuntamente umbrales GPS ≤25 m y PK ≤100 m. En el primer tramo provisorio recorrido la incertidumbre de PK se situó aproximadamente entre 455 y 500 m; no se cumplió el máximo del motor de avisos. La segunda restricción ascendente comenzaba muy cerca del punto donde finalizó la captura, pero PK seguía con incertidumbre >100 m.
- **Casilla de cotejo del boletín `verifyBulletin0730`:** su estado al momento de la circulación NO puede reconstruirse desde el respaldo. El motor 0776 exige la casilla marcada, auditoría activa, muestra reciente (≤12 s), GPS ≤25 m, PK ≤100 m y sentido/intervalo documental correcto; si falla algún requisito oculta el popup en vez de mostrar el motivo.

## Diagnóstico y prioridades
1. Confirmada existencia de lecturas GPS durante el recorrido **y** interrupciones; no interpretar segmento punteado como pérdida total de GPS.
2. Separar indicadores «sin marca de estación», «GPS_LOST», «hueco de historial de velocidad», y «PK impreciso»: corresponden a fenómenos diferentes.
3. Visualización de techo marrón: corregir feedback cuando sólo existe una muestra provisional y evitar trazar cumplimiento no verificable. No aumentar arbitrariamente tolerancias para forzar alertas.
4. Ventanas de cartelería: incluir en pestaña GPS estados explícitos de habilitación, cotejo, precisión GPS, precisión PK y precaución próxima, sin registrar ausencia física sin observación.
5. Crear pruebas con datos sintéticos equivalentes a tramos cortos, PK impreciso y pérdida/restauración para verificar avisos de proximidad sin falsas certezas.
6. No modificar `index.html` estable ni borrar datos/historial. Resguardar el archivo original en destino privado, no en GitHub/Pages.

**Estado:** diagnóstico local confirmado; correcciones y regresiones de motor GPS/cartelería pendientes. No afirmar que funciones estén validadas a bordo.
