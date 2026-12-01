# 01/12/2026 — Chat 13: verificación visual de 0.8.3 en Samsung Android

## Alcance y evidencia
Dos capturas remitidas por el auditor desde el celular: (1) gráfica ampliada «Velocidad GPS y límites documentales» de servicio histórico 3112 y (2) módulo GPS con servicio 3112 archivado/cerrado. Las capturas se revisaron en el chat; no se adjuntan al repositorio ni se modifican datos de auditoría.

## Confirmado visualmente
1. El módulo GPS muestra el panel «Modo excepcional · techo general 50 km/h», campo «Referencia de la disposición / comunicación de Transporte» y botón «Activar modo excepcional 50 km/h».
2. El botón está inhabilitado porque el servicio 3112 figura como «auditoría cerrada» y no hay una auditoría activa. Esta condición es esperada; **no constituye un fallo de activación**. No se ha ensayado una activación real del modo.
3. La gráfica de velocidad muestra la leyenda corregida «Precaución provisoria de velocidad» y distingue H21 permanente negro punteado y referencia naranja de 50 km/h por orden manual. La línea naranja no se aprecia como activa en el servicio histórico, en consonancia con «0 lecturas en modo; sin activación actual».
4. La captura informa para servicio 3112: **619 muestras GPS**, **48 con precisión básica GPS/PK**, **140 con techo provisorio documental** (**109 reconstruidas para gráfico** desde boletín de 28/11/2026; de ellas 6 con precisión básica GPS/PK) y **3 interrupciones >25 segundos**. Estas cifras son rótulos visibles, no se ha contrastado el JSON ni las fuentes primarias.
5. En el gráfico de marcha se presenta el tramo histórico «Villa Rosa → Grand Bourg» con «6 marcas, 5 tramos» y H21 gris punteado; no se presume que represente todo el servicio 3112.

## Observación de usabilidad
En el Samsung el gráfico ampliado de velocidades resulta pequeño debido al ajuste de anchura y el bloque explicativo ocupa mucho espacio vertical. Recomendación para pulido posterior: priorizar altura útil del gráfico, simplificar texto en pantalla, dejar explicaciones técnicas plegables y conservar acceso a «Vista completa» / «Ampliar para leer». No cambiar los datos ni las reglas de cálculo por problemas de presentación.

## Pendiente y siguiente acción
- Pedir al auditor validar **Informe A4** sobre el servicio histórico 3112 (sin crear ni activar un servicio nuevo): abrir Informe, verificar correspondencia del servicio y legibilidad del resumen/estaciones/gráficos y aportar una captura de vista previa sin datos personales.
- Cotejar el texto gráfico y las curvas con datos históricos solo si surge una inconsistencia concreta.
- Validar en una prueba controlada, bajo disposición real y referencias oficiales, activación/desactivación 50 km/h en otra ocasión. No activar sobre la auditoría cerrada ni simular orden real.
- Confirmar tablas oficiales por PK y vía antes de inferir alcances de límite por temperatura.
- Mantener main/index.html estable 0.8.0 intacta; no modificar ni borrar historiales.
- Este registro es **verificación visual**, no ejecución de regresión, CI ni validación de campo del modo excepcional.
