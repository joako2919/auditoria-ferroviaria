# Incidencia del 28/11/2026 — servicio demorado excluido del selector H-21

**Estado:** registrada para implementación esta noche o mañana; no corregida aún. **Versión observada:** candidata integral experimental 0.7.76. **Prioridad:** alta por bloqueo de auditorías a bordo.

## Escenario reproducible
- Sábado 28/11/2026, aproximadamente 14:27, estación seleccionada **Boulogne Sur Mer**, **vía descendente hacia Retiro**; auditor quería abordar **servicio 3070**, que llegaba demorado.
- Pantalla ofrecía como primeros trenes 3072 (14:38), 3074 (15:00) y 3076 (15:22); no ofrecía 3070, cuya partida H-21 ya había transcurrido aunque seguía pendiente su paso real.
- La pantalla mostraba literalmente «No se ofrecen trenes anteriores». El usuario debió abandonar la selección de 3070 y esperar otro servicio.

## Causa corroborada en código
En `pruebas/gps-0776-carteles-doble-ventana-experimental.html`, rama `main`, función `filter()` de selección de servicios, el cálculo de `subset` aplica **`.filter(x=>x.time>=now-10000)`**, dejando fuera todos los servicios cuya hora teórica H-21 pasó hace más de diez segundos. La UI también indica deliberadamente que no se ofrecen trenes anteriores. El selector no dispone de un mecanismo para tren demorado.
La fecha y el sentido también deben continuar filtrándose; no se trata de ofrecer trenes de otros días, ni de dar por comprobada una demora sin observación real.

## Solución pedida (próxima sesión)
1. Ofrecer una sección visible y corta **«Trenes anteriores / servicio demorado»** (desplegable, botón o selector especial) sin perder el bloque de «Próximos tres» que agiliza la operación habitual.
2. Incluir, por ejemplo, 3070 cuando su hora H-21 ya pasó, sin obligar a esperar 3072. Permitir elegir al menos un número razonable de servicios anteriores de **la fecha, estación, sentido y destino correctos**; valorar «Ver todos los servicios del día» para demoras largas.
3. Diferenciar las etiquetas **«horario H-21 ya transcurrido»** y **«demora real confirmada»**: el programa no conoce la demora real sin observación o fuente autorizada. No usar automáticamente «tren demorado» como hecho confirmado.
4. La selección manual de 3070 debe persistir al continuar con Dotación / GPS / inicio de auditoría y no ser descartada al recalcular filtros por reloj.
5. Mantener la hora teórica original H-21 para medir adelantos/atrasos reales; registrar hora GPS real y estación de abordaje incluso cuando el inspector comienza auditoría en estación intermedia.
6. No fabricar llegadas ni partidas previas ni modificar servicios completados: diferenciar **no auditado** de **cero**.
7. Conservar datos locales, auditorías anteriores, historial y protección de dotaciones (no publicar nombres/legajos/respaldo). No tocar `index.html` estable sin validación y respaldo.

## Pruebas de aceptación / regresión
- Simular sábado 28/11, Boulogne Sur Mer, sentido descendente, reloj 14:27; verificar selección 3070 aunque 3072 sea el primero próximo.
- Elegir tren anterior a 14:27 y pasar a Dotación/GPS sin que el filtro lo reemplace.
- Servicio próximo sin retraso mantiene selección rápida de próximos tres.
- No mezclar sentidos, fechas, destinos, itinerarios o servicios sin paso por estación seleccionada.
- Demora prolongada: acceder a más de un servicio anterior si fue necesario.
- Trenes anteriores se presentan como «H-21 anterior», no se indica demora factual sin constatación.
- Conservar H-21, el cálculo de diferencias de marcha y la separación de auditorías por fecha/servicio; comprobar regresiones de cartelería GPS, boletines y reportes.

**Punto de continuidad:** estudiar un selector de servicios anteriores con confirmación explícita y desplegable pequeño, implementar en rama experimental, probar regresiones y validar a bordo. No atribuir la mejora a 0.7.76 hasta que se publique y confirme.
