# 01/12/2026 — Chat 13: revisión del PDF exportado del servicio 3112

El inspector entregó PDF de ocho páginas generado en Android por la versión 0.8.3 (fecha de emisión 01/12/2026 10:56). Documento original conservado en el chat, no subido al repositorio por datos personales.

## Hallazgos verificables
1. Portada identifica servicio 3112, 28/11/2026, Villa Rosa → Retiro, modalidad H21 normal. Correcta respecto al servicio revisado.
2. **Falla crítica en gráfico impreso (pág. 2)**: muestra tren 3075, horario teórico 13:45–15:22 y 0 movimientos, aunque el mismo PDF del 3112 registra seis partidas reales a partir de 21:07. Se identificó dependencia de gráfico respecto al selector editable «tren», y se cambió en la rama experimental para usar primero el tren de la auditoría seleccionada. Commit 9516ca02bdc15e3aaf62238e48c1fbb515b4c512; prueba estática añadida en 3731ea7b1d3003f3982f388a02c19d66be4a712f. **Pendiente validación gráfica real y CI.**
3. **Inconsistencia horaria (pág. 5)**: columna Momento 09:07:23 y Real 21:07:23 en la misma fila. Se repite para las seis partidas. Se debe investigar origen, zona horaria y formato; no corregir arbitrariamente horas almacenadas.
4. El PDF se exportó en **tamaño Carta 612×792 pt**, no A4 595×842 pt, pese al rótulo del botón. La hoja elegida en el diálogo Android puede prevalecer sobre la regla CSS @page size:A4. Verificar opciones de tamaño en impresora/guardar PDF; no prometer que CSS obliga al navegador Android.
5. Cuatro episodios de pérdida de GPS en continuidad y tres intervalos >20 s entre muestras GPS son métricas de origen/criterio diferentes; no equiparar sin cotejo.
6. Informe contiene duplicación de resúmenes y fuentes técnicas, tablas densas, y páginas 7/8 extensas; mejorar presentación priorizando resultados y anexos técnicos. No perder información ni convertir un indicio GPS en infracción certificada.
7. Novedad GPS en PK aproximado 31/662: «POSIBLE EXCESO NO VERIFICADO» (36.6 GPS frente a 30 documental); pendiente cotejo de fecha, vía, sentido, PK, precisión y documentos oficiales.

## Próximos controles
- Confirmar CI del arreglo y abrir gráfico/impresión nuevamente en servicio archivado 3112 sin iniciar nueva auditoría.
- Corregir discordancia entre fecha/hora «Momento» y «Real» tras verificar si existen campos epoch/UTC distintos.
- Seleccionar A4 explícitamente en diálogo Android y cotejar propiedades del PDF final.
- Garantizar no alterar estable 0.8.0, histórico ni bases.
