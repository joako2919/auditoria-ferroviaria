# 01/12/2026 — Observación visual de gráficos ampliados 0.8.3 en Android

## Evidencia recibida en el chat (sin subir captura ni datos privados al repositorio)
- Vista «Gráficos ampliados de circulación» cargó con botones **Actualizar**, **Cerrar**, **Vista completa** y **Ampliar para leer**.
- Se ven secciones: Marcha/H21, Velocidad GPS y límites documentales, techo provisorio por PK, y horarios/diferencias en minutos:segundos.
- En la captura, **«Ampliar para leer» parece seleccionado**: la marcha se muestra parcialmente y aparece desplazamiento horizontal. Esto por sí solo no prueba que los puntos falten; comprobar **«Vista completa»** antes de atribuir defecto a datos/curva.
- La curva GPS muestra cambios y separaciones; las referencias H21/provisoria son documentales, no certifican limitaciones aplicables sin cotejo de vía, PK y fecha.
- La captura larga parece repetir un nombre de estación en el eje; la lista canónica `ST076` contiene estaciones únicas. No editar recorridos ni el H21 por una posible superposición de captura larga. Contrastar con foto convencional en vista completa.
- Hay datos históricos incompletos: sin marcas en todas las estaciones. No interpolar ni completar horarios faltantes.

## Estado
**Gráficos ampliados: abiertos y visibles, pero pendiente confirmación panorámica y legibilidad del diagrama completo en Android.** Las 94/94 pruebas automáticas anteriores validan sintaxis/DOM y abrir-cerrar, no la calidad visual del gráfico real.

## Paso inmediato
1. En panel ampliado pulsar **Vista completa** y cotejar que aparezcan todos los trazos/estaciones sin recortes; si se ve, cerrar y abrir **Informe**.
2. Validar A4 en móvil y vista previa de impresión; cotejar contra auditoría seleccionada sin compartir datos personales.
3. Boletín de la fecha del nuevo servicio y cartelería GPS siguen pendientes de cotejo físico; conservar respaldo y 0.8.0 estable.

No publicar datos de campo identificables, nóminas, archivos privados, JSON o boletines restringidos.
