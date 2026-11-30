# Bitácora · 30/11/2026 · continuidad integral 0.8.3 experimental

## Motivo
Se retoma el cierre de **todos** los módulos parciales del 26 al 30/11; la mejora aislada del gráfico NO constituye cierre de aplicación. Punto de partida: `experimental-0820-limpieza-modulos-20261130`, no `main/index.html`.

## Incorporado a la candidata 0.8.3
1. **Gráfico de marcha:** color de origen y destino en cada semitramo cuando cambia la clasificación real. Se mantiene el H21 punteado, sin unir estaciones no contiguas ni alterar los movimientos.
2. **Selección documental:** preferir para la evaluación el último boletín guardado **de la fecha de la auditoría**; los guardados posteriores de otros días no desplazan el documento aplicable. Sigue siendo obligatorio el cotejo humano explícito de 0.8.2.
3. **Estadísticas e Informe A4:** bloque de **cobertura documentada** limitado a la auditoría actual; movimientos cotejados/no cotejados H21, adelantos, atrasos, novedades, detenciones, resultados visuales de carteles, número de muestras GPS e interrupciones observadas en la serie de velocidad/PK.
4. **GPS:** botón de reinicio **manual y confirmado** del seguimiento de geolocalización cuando se detecta ausencia de lectura fresca, sin eliminar historial. Recuperar la conexión no reconstruye lecturas perdidas ni garantiza registro GPS en segundo plano.
5. **Pruebas:** archivo `tests/regresion-0830.cjs` basado en la regresión de 0.8.2, ampliado para boletín por fecha, aislamiento por auditoría, huecos GPS, componentes de informe e interfaz; workflow de Chromium en `.github/workflows/regresion-0830.yml`.

## Estado
- Cambios comprometidos en la rama `experimental-0830-cierre-integral-20261130` y archivo `pruebas/auditoria-0830-cierre-integral-experimental.html`.
- JavaScript: 54 scripts compilados sintácticamente al producir el HTML, sin errores de sintaxis.
- **No afirmar regresión Chromium final ni aprobación en terreno** hasta comprobar la corrida CI y realizar recorrido físico.
- `main/index.html` 0.8.0 permanece sin cambios; 0.8.2 no se reemplazó.

## Pendientes reales conservados de 0.8.2 (no cerrados)
- Validación GPS de estaciones y recuperación real tras Tierras Altas, cortes y segundo plano en Samsung S22.
- Secuencia GPS asistida de avisos, inicios y fines de carteles; PK, vía, sentido y precisión documentados; confirmación visual.
- Integridad de la curva H21 permanente, provisional cotejada y GPS real; presentación móvil y límites especiales, sin inferir infracciones.
- Verificación exhaustiva del PDF A4 y exportaciones, períodos de permanencia y diferencias por servicio.
- Lectura diferenciada de trabajos de 24 horas, indicaciones de Transporte y otras cláusulas del boletín; el importador existente no las integra.
- Limpieza del bloque gris de Velocidades, accesibilidad en móvil, control de copia JSON y recorrido operativo completo.
- Sin aprobar públicamente la nueva versión hasta regresión y prueba física.

## Precauciones
El HTML de pruebas y el publicado comparten almacenamiento del mismo origen en GitHub Pages. **Hacer respaldo JSON, cerrar auditorías anteriores y no abrir simultáneamente dos versiones.** No publicar bases de personal, boletines reservados ni registros reales en GitHub. La app no reemplaza el RITO, itinerario o disposiciones oficiales.
