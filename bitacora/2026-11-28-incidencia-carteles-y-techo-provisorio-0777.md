# Incidencia en terreno — 28/11/2026 15:31 — 0.7.77

**Estado: pendiente de diagnóstico con marcas locales y verificación real en teléfono; NO VALIDADO.**

El inspector reporta desde el celular que el gráfico de velocidad GPS/H-21 muestra curva celeste y un límite permanente negro punteado, pero no muestra el **techo de precaución provisoria en línea marrón punteada** esperada; tampoco se desplegaron las ventanas de aviso pequeño / ventana grande de control de carteles GPS. No asumir que las precauciones se respetaron ni que faltaban carteles.

## Diagnóstico inicial confirmado en código
- En `alertasCarteles0776Js.tick()` (conservado en 0.7.77), **no hay ventanas automáticas** si la auditoría no está `en_curso`, si `#verifyBulletin0730` no está marcado, o si no existe una muestra reciente (`≤12s`) con PK numérico, precisión GPS `≤25m` y estimación PK `≤100m`. Si no hay candidato en vía/sentido/PK documental, tampoco aparece aviso. El código actual **oculta silenciosamente** la ventana ante estas condiciones, sin mostrar motivo en la pestaña GPS.
- Importar y guardar el PDF **no marca automáticamente** `verifyBulletin0730`; requiere cotejo humano. La casilla está en **Velocidades**, fuera de la pestaña operativa **GPS**.
- El gráfico de velocidades recibe `lp` (límite provisorio) sólo si el boletín está cotejado, existe PK estimado aplicable y coincide la precaución y el sentido; `speedGraph0732` lo guarda como `lp: null` fuera de ese caso. El renderer usa segmentos de `lp` con más de un punto y corta en faltantes/saltos de tiempo. Por eso un punto documental aislado puede verse como **punto marrón** o ningún trazo y NO como un techo continuo, aunque la leyenda muestre la categoría.
- El gráfico ampliado reconstruye `lp` desde el boletín de la fecha de la auditoría, sólo en puntos con PK correlacionable; muestra en su texto inferior cantidades de muestras GPS, puntos con techo provisorio y precisión. No extrapolar tramos sin evidencias.

## Falta comprobar con evidencia del recorrido (no publicar datos personales)
1. Número de servicio, sentido y estación/PK aproximado del gráfico 15:31 (si está disponible) y si auditoría figuraba `en_curso`.
2. Estado de `verifyBulletin0730` en Velocidades (marcado/desmarcado). NO pedir asumir cotejo sin revisar el boletín.
3. Texto inferior debajo del gráfico ampliado: muestras totales, puntos con techo provisorio, puntos con precisión básica, boletín de fecha.
4. Estado de PK/precisión GPS en pantalla; verificar si realmente coincidía con tramos del boletín vigente 28/11 (06/863→06/914 40 km/h descendente, 29/000→21/340 60 km/h descendente, y correspondientes ascendentes).
5. Ver si se probaron los tres carteles en rango de distancias; no registrar `Faltante` a partir de un silencio del programa.

## Corrección de producto que debe abordarse (rama experimental, sin modificar estable)
- Mostrar **estado habilitante visible en GPS**: auditoría activa, fecha/boletín cargado, cotejo (requerido), PK/precisión/edad de última muestra, sentido, precaución próxima, distancia y motivo específico por el que no hay aviso. Sin ocultamiento silencioso.
- Ofrecer acceso directo a la casilla de confirmación de cotejo desde el flujo GPS, manteniendo una sola fuente de verdad y sin marcarla automáticamente ni persistir confirmación equivocada.
- Dibujar techo provisorio marrón sólo con datos documentales y muestras correspondientes, evitar que un solo punto parezca un techo y explicar en gráfico si falta evidencia suficiente; distinguir no evaluable de cumplimiento.
- Ensayar simulación con registros sintéticos 28/11 para aproximación aviso (1200m), ventana grande (130m), inicio, fin, cierre sin respuesta, precisión fuera de tolerancia, boletín sin cotejo, y no mostrar alertas falsas; validar a bordo con Android real.
- Agregar regresión específica sobre función de alertas e incorporación del techo provisorio, además de 36/36 de navegación de 0.7.77. Las 36 pruebas anteriores NO abarcaban ejecución real de disparo de carteles ni continuidad del techo.
- Nunca publicar nómina, legajos, respaldo de auditoría o documento reservado. No tocar versiones estables ni borrado de historial.

**Medida inmediata:** realizar la auditoría con procedimiento operativo normal; la app sigue en ensayo. No interpretar ausencia de ventana ni de marrón como ausencia de precaución o evidencia de conformidad.
