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

## Ampliación funcional solicitada el 28/11/2026: tren demorado + tren especial serie 200

### Tren regular anterior con posible demora
- Ofrecer selección de servicios anteriores al reloj actual, incluido 3070 al esperar en Boulogne Sur Mer mientras el selector proponía 3072. Mantener servicios próximos como acceso rápido y disponer de buscador/lista de todos los servicios H-21 que pasan por la estación, fecha y sentido.
- Al seleccionar un tren anterior, mostrar su **desfase teórico respecto del reloj actual** («H-21 pasó hace X min»). **NO confundir** ese desfase con un evento de paso/llegada real medido. Confirmar demora real al registrar arribo, paso o partida con hora observada; desde esa primera marca calcular `real − H21` y representar el color.
- Codificación actualmente implementada en `classify076` y en leyenda del gráfico: celeste para adelanto, verde para diferencias 0 a +180 segundos, naranja de +181 a +300 segundos, rojo para más de +300 segundos. Violeta es un **resalte de alerta histórica registrada**, no una demora arbitraria; conservar compatibilidad con gráfica 0.7.74 y revisar umbrales/leyendas redundantes, sin redefinir colores sin acuerdo.
- Mostrar la condición previa de potencial atraso en un distintivo separado o neutro («horario teórico ya transcurrido / demora por confirmar»), evitando falsear marcas y color de circulación. Tras primera observación, actualizar clasificación desde el evento realmente medido.

### Servicios especiales numerados en la serie 200
- Disponer de opción **«Tren especial»** con campo explícito para ingresar número e indicar sentido/estación/destino, sin depender de que el servicio aparezca en H-21.
- Reglas de numeración aportadas por inspector: **202, 204, 206, 208, 210... = pares, vía descendente hacia Retiro**; **201, 203, 205, 207... = impares, vía ascendente** (hacia Villa Rosa). No corregir automáticamente el sentido sin informar y validar; evitar confundir números con trenes regulares, usar un identificador de auditoría único por fecha+servicio+origen.
- Estos especiales pueden disponerse operativamente para equilibrar formaciones/frecuencias; el sistema debe admitir su aparición eventual sin inventar horarios teóricos.
- **Punto crítico:** si el tren especial NO tiene horario de referencia validado, registrar tiempos reales y observaciones, dejando diferencias contra H-21 como «sin horario teórico» (gris/sin cotejo), **no cero ni demora calculada**. Si se ingresa un horario extraordinario oficial documentado, guardar su procedencia y usarlo como referencia diferenciada, no como H-21.
- Preservar dotación, auditoría manual/GPS, precauciones y cartelería, historial e informes para trenes especiales, sin publicar información reservada en GitHub o Pages.

### Regresión adicional antes de publicar
1. Tren 3070, sábado 28/11, Boulogne Sur Mer, sentido descendente: habilitado aunque haya pasado su hora teórica y 3072 sea próximo.
2. Validar desviación temporal por reloj **sin** imputar automáticamente llegada real o alerta roja; registrar demora real al observar evento y aplicar umbrales 0–180 / 181–300 / >300 segundos y alerta violeta solo si corresponde.
3. Seleccionar tren especial 202 en descendente y 201 en ascendente; validar 204/203 y destinos reales elegidos, sin permitir duplicidad de registros por la misma auditoría.
4. Para especial sin horario documentado, registrar datos reales sin presentar demora H-21 inventada.
5. Para especial con orden/horario extraordinario autorizado, comparar contra esa referencia claramente identificada y mantener trazabilidad de fuente.
6. Asegurar persistencia al cambiar entre Servicio → Dotación → GPS → Velocidades → Informe → Estadísticas. No alterar registros de otras auditorías ni bases locales; mantener estable 0.7.22 intacta.

**Situación:** requisitos agregados a bitácora. Sin implementación aún; se trabajará en rama experimental y se publicará solo tras regresión y verificación en celular.
