# 01/12/2026 — Restitución del gráfico H21 teórico y diferencias coloreadas 0.8.3

## Reclamo y causa técnica
El auditor constató en Android que el gráfico ampliado del servicio 3112 conservaba la **marcha real multicolor**, pero no mostraba la **línea teórica H21 gris punteada** ni las **diferencias numéricas por estación** acordadas anteriormente.

Revisión del código `renderFocus0755`: el itinerario utiliza abreviaturas (por ejemplo `M. ALBERTI`, `CDAD. TORTUGUITAS`) que se comparaban por igualdad literal normalizada contra nombres completos de `ST076`. Ello dejaba puntos teóricos sin emparejar; los valores `m:ss` existían solamente en el texto de consulta sobre puntos, no como rótulos dibujados.

## Corrección integrada (solo experimental)
1. El emparejamiento de estaciones usa `canonStation0714`, con alias ya existentes del H21 para origen, destino, registros observados y programados.
2. Además de los horarios programados importados de `schedules076`, se pueden recuperar los `planned` grabados en **movimientos de la auditoría seleccionada**; no se mezclan servicios ni se inventan puntos de otras estaciones.
3. Trazado H21 más visible: línea gris oscuro punteada de 4.5 px sobre fondo blanco, con marcadores cuadrados. **No unir estaciones sin referencia consecutiva**; no interpolar ausencia de marcas.
4. Marcha real multicolor original conservada, segmentada y sin inventar movimientos.
5. Etiquetas junto a cada punto real con **diferencia +m:ss** y el mismo color de la clasificación, borde blanco para legibilidad. Vista ampliada toma el mismo SVG.
6. Alineación horaria básica para cruce de medianoche; viewBox ampliado y leyenda H21 vs real.

## Regresión verificable
- Rama `experimental-0830-cierre-integral-20261130`; commit `49dafb77fc7b622d1ff5fd1f821d200fa09a05e0`.
- GitHub Actions `46643369277`, job `142628073069`: **97/97 aprobadas, 0 fallas**, Chromium con datos 100% sintéticos.
- Nuevas pruebas: seis estaciones de ensayo Villa Rosa a Tierras Altas, H21 teórico 5 segmentos usando alias, 6 rótulos `m:ss` en colores, y copia de curva y rótulos al gráfico ampliado.
- HTML publicado aisladamente en `main/pruebas/`, commit `6135d8323ca79c51299193429afa4598f4248e21`, blob `ad048cd79c6955c2dc4e3f842c1b8bac3299bae1`.
- `main/index.html` estable 0.8.0 continúa sin cambios. No se editó almacenamiento local ni registros reales.

## Verificación aún pendiente
Abrir la versión experimental en Samsung y recargar la página; entrar a **Estadísticas → Ver gráficos ampliados → Vista completa** y comprobar que ahora se vean las dos curvas y diferencias junto a las estaciones **del servicio 3112**. La regresión sintética no sustituye esa validación visual ni una prueba de circulación en tren.

**Siguiente módulo:** Informe A4 y cotejo de boletines, seguido de prueba GPS real. Conservar respaldo JSON privado y control manual.
