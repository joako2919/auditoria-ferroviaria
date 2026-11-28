# 28/11/2026 — Auditoría servicio 3093 · Validación parcial 0.7.78 (capturas 18:14–19:45)

**Fuente:** ocho capturas de pantalla aportadas por inspector, no respaldos personales ni documentos oficiales. **No se alteró ni publicó el contenido de una auditoría**, tampoco se modificó código ni versión estable.

## Evidencia observada
- Captura 18:14: «Techo provisorio según boletín · por PK» visible, boletín 28/11, inicialmente sin marca de cotejo manual, esperando GPS.
- Capturas 19:34 / 19:37: ventana pequeña «Próximo cartel» para FIN 29/000, 60 km/h, distancia nominal 605 m (PK ±164 m), y AVISO 30/680, 30 km/h, distancia nominal 667 m (PK ±168 m). En las dos ventanas **aparecen los botones de confirmación visual incluso estando todavía lejos**; contradice la regla prevista «chico = aviso sin decisiones / grande = confirmar».
- Captura 19:42: ventana GRANDE «CONTROL VISUAL: CARTEL FIN», PK 32/200, velocidad 30 km/h, distancia nominal 108 m, PK ±180 m (GPS ±4 m). Botones aparecen en tamaño grande.
- Captura 19:44: pantalla del informe indica servicio 3093 en curso, 5 movimientos, 0 detenciones, «Carteles 4», 0 novedades. «Carteles 4» = registros de cartelería, **no 4 presencias verificadas**: se deben revisar sus resultados reales en respaldo privado.
- Captura 19:44: «Próximo cartel: FIN» de PK 33/150 a distancia nominal 182 m, PK ±153 m.
- Captura 19:45: casilla de cotejo del boletín marcada, PK 33/338 ±81m; gráfico marrón documenta 30 km/h, PK 31/480–32/200, y 40 km/h, PK 32/200–33/150. El gráfico indica 83 muestras ubicadas, 41 de precisión básica; no certifica excesos ni presencia física.
- Captura 19:45: bandeja «4 aviso(s) por revisar» ofrece cuatro alertas experimentales sobre aproximaciones a 800 y 1200 metros (dos por cada uno de dos tramos). Son mensajes **independientes** de los «Carteles 4» registrados; producen duplicidad visual de comunicación y confusión de conteos. No imputar necesariamente cuatro controles duplicados.
- Los gráficos en celular se desbordan horizontalmente y recortan parte de títulos, etiquetas de PK y segmentos: el diseño permite desplazamiento lateral, pero necesita mejor encuadre legible.

## Causa técnica confirmada al leer código 0.7.78
1. `tick()` determina `big = chosen.dist <= cfg.grande` y establece `alertaAcciones0776.hidden = !big || !!selected`, pero CSS aplica `#alertaCartel0776 .acciones0776{display:flex}`. Esa regla de autor puede anular `hidden` para la fila de botones: las capturas pequeñas muestran los tres botones. Corregir con regla para descendientes `[hidden]{display:none!important}`; regresión DOM + CSS computado en mini y grande.
2. Selector `nextCandidate()` calcula objetivos teóricos aviso/inicio/fin por sentido y ordena por `dist`, con banda de incertidumbre PK. No se ha validado con registro real si cada cartel apareció en secuencia y se cerró al pasar; no asumir cumplimiento por pantallas.
3. La bandeja `.nav-inbox0732` guarda avisos «por revisar» en almacenamiento separado de `records076` de `cartel076`; los contadores sirven para propósitos distintos, pero el flujo actual da sensación de avisos duplicados y carga operativa innecesaria.
4. El gráfico por PK se monta con SVG de ancho intrínseco 960 y `min-width:580px` en móvil, por lo que queda horizontalmente desplazado/cortado. Revisar escala, leyenda y navegación sin sacrificar PK ni tramo de 51 m.

## Cambios próximos, SOLO rama experimental y después de respaldo
- Hacer efectiva la ocultación de los tres botones y de confirmación en ventana pequeña; mini alerta informativa simple, grande para control cuando se entra realmente en rango.
- Unificar o relegar alertas experimentales 800/1200m legadas a Historial sin duplicar avisos del motor 0778; no borrar registros ni marcar «leído» unilateralmente.
- Documentar número, tipo y resultado de carteles observados vs no observados/no controlados/sin verificar y su impacto en novedades/dashboard. Diferenciar «Carteles 4» de «4 confirmados».
- Revisar arbitraje de candidatos cuando tramos consecutivos comparten PK de fin/inicio; asegurar distancias nominales y secuencia coherente según sentido y precisión, evitando que una ventana anterior bloquee otra.
- Mejorar gráfico móvil: opción vista completa de ancho, vista desplazable con barra clara, etiquetas siempre visibles; conservar marrón por tramos documentales y lectura diferenciada de GPS.
- Pruebas de regresión con Chromium de mini ocultando botones, grande mostrando botones, cambio de etapa, cierre, persistencia, revisiones con PK ±180 m, ocho pestañas, importación PDF 28/11, gráfico en 360px y 400px. Después validar Android GPS real.
- No utilizar estas ventanas experimentales como fuente de instrucciones de conducción o acreditación de existencia/ausencia física de cartelería.
