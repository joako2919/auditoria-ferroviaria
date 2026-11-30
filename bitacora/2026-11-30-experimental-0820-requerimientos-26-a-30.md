# 30/11/2026 · Auditoría Ferroviaria 0.8.2 experimental · revisión acumulada 26–30/11

## Solicitud y evidencia
El inspector pidió recuperar los acuerdos del 26, 27, 28 y 30/11 antes de la prueba del 01/12. La captura compartida de la 0.8.1 en Chrome Android muestra en la solapa Velocidades: banner «VIOLETA 0» fuera de lugar; casilla «Verifiqué manualmente...», en vez de una ventana de cotejo; controles de audio de prueba en Velocidades; panel «En línea» separado al pie; exceso de información técnica.

Se releyeron las bitácoras `2026-11-26-cierre-integral-requerimientos-y-plan-nueva-estable.md`, `2026-11-28-alertas-gps-carteles-doble-etapa.md`, `2026-11-28-continuidad-0776-modulos-y-seguridad.md` y las bitácoras de consolidación 0.8.0 y 0.8.1. No presentar tareas anteriores como pendientes nuevas si ya fueron verificadas.

## Versiones
- **0.8.0**: piso consolidado de GitHub Pages, `main/index.html`, **sin cambios**.
- **0.8.1**: experimental publicada y conservada.
- **0.8.2**: `pruebas/auditoria-0820-cotejo-modulos-experimental.html`, desarrollada en `experimental-0820-cotejo-paneles-20261130` y publicada como ruta aislada en `main/pruebas/`. URL de Pages: https://joako2919.github.io/auditoria-ferroviaria/pruebas/auditoria-0820-cotejo-modulos-experimental.html

## Cambios incluidos en 0.8.2 (sí implementados)
1. **Estadísticas:** recuadro VIOLETA trasladado desde Velocidades a Estadísticas; se preservan historial y botones de atención. No implica acuerdo sobre nuevos umbrales de color.
2. **Velocidades — cotejo:** casilla interna `verifyBulletin0730` oculta visualmente (no eliminada), reemplazada por botón «Cotejar precauciones del boletín». Abre ventana con fecha y archivo, lista de velocidades, PK origen/destino, sentido/vía, cierres PAN y anomalías; exige confirmación humana de lectura documental. Sólo habilita la compuerta preexistente de avisos si hay servicio activo, fecha del PDF igual a la fecha de auditoría y al menos una precaución de velocidad documentada. Al cambiar servicio, boletín o contenido de restricciones se invalida la aprobación. Cerrar sin confirmar mantiene controles automáticos suspendidos. **El cotejo de esta ventana sigue siendo una afirmación humana**, no certificación automática de normativa o vía.
3. **Herramientas:** movidos sin recrearlos los controles de «Activar avisos de prueba», prueba de sonido/vibración y modalidad Android/iOS; conservan eventos y valores. Se retira el botón de salto redundante.
4. **Herramientas — conectividad:** indicador «En línea» desplazado al acordeón Conexión/GPS, sin eliminar su lógica de actualización.
5. **Velocidades — legibilidad:** gráfico de techo provisorio por PK queda consultable en acordeón, con acceso a gráficos ampliados. Reglas H21/estado de bases se repliegan en una sección de consulta. Se trasladan dos párrafos técnicos extensos a Herramientas. Se conservan PK manuales y avisos pertinentes.
6. **Módulos base:** Servicio, Dotación, GPS, Bases, Velocidades, Estadísticas, Informe y Herramientas conservan sus identificadores de registro y acceso. No se editaron los legajos reales ni bases privadas en el repositorio.

## Prueba de regresión reproducible
- Script: `tests/regresion-0820.cjs`.
- Resultado de ejecución sintética sobre el HTML exacto: **34 comprobaciones aprobadas / 34, sin fallidas**.
- Verificado: compilación de 53 scripts inline, seis módulos principales y dos auxiliares, controles originales intactos, modal y condiciones de aprobación, separación VIOLETA, traslado a Herramientas de controles, seguridad de fecha/auditoría cerrada/sin PDF/sin velocidad, exclusión de PAN como velocidad, fingerprint por servicio y límite, importadores e historial conservados, gráfico H21/real existente, y ausencia de dos nombres de prueba sensibles de la nómina.
- **Limitaciones:** no se corrió aún un navegador Android real sobre la 0.8.2, no se verificó visualmente todos los paneles con captura posterior, ni se reprodujo recorrido GPS en campo. Las 34 verificaciones son sintéticas, de código y modelo de cotejo. No sustituyen las 52/52 pruebas previas 0.7.80 ni las pruebas en campo.

## Matriz de continuidad de los 8 módulos (pendientes, no declarar terminados)
| Módulo | Estado en 0.8.2 | Requerimientos aún por cerrar |
| --- | --- | --- |
| Servicio | Acceso y H21 preservados | Mostrar datos de servicio con claridad, validar horarios y sentido durante circulación completa |
| Dotación | Selector y personal local preservados | Verificar en Android continuidad de bases sin duplicaciones ni pérdida tras cambios |
| GPS | Mejoras de 0.8.1 y controles manuales preservados | Corrección definitiva de estaciones 3112 a partir de Tierras Altas, 23 estaciones, recuperación de pérdida GPS, evitar inventar estaciones; campo |
| Bases | Importadores e historial sin cambios | Mantener vista previa/confirmación Excel/PDF/JSON, boletín del día y protección de datos |
| Velocidades | Nueva ventana de cotejo, audio retirado del panel, consulta compacta | Verificar carteles Aviso–Inicio–Fin con GPS/PK y precisión real; precauciones solapadas; techo H21 permanente y provisorio por tramo; seguridad de no imputar exceso |
| Estadísticas | Violeta trasladado y gráficos 0.8.1 conservados | Dashboard integral de horarios, permanencias, carteles, velocidad y todos los colores (amarillo sujeto a acuerdo), gráficos compactos y ampliados legibles |
| Informe | Función conservada | Mejorar informe completo por fecha/servicio, reflejar todas las incidencias y trazabilidad |
| Herramientas | Audio, diagnóstico y estado red reubicados | Depurar herramientas obsoletas/duplicadas; conservar respaldo integral, controles manuales y configuración de alertas |

## Condiciones para prueba de campo del 01/12
- Antes de iniciar auditoría experimental, exportar **respaldo integral JSON privado**. Las rutas stable/experimental comparten dominio y `localStorage`; no correr dos auditorías simultáneas.
- Revisar foto de 0.8.2 Velocidades: sin «VIOLETA», sin checkbox directo, sin tarjeta de audio, sin indicador «En línea» al pie; cotejo visible y modal operativa.
- Revisar Estadísticas: banner violeta aparece en su panel, sin asignar falsos positivos.
- Revisar Herramientas: pruebas de audio y red accesibles, botones funcionales.
- Revisar boletín con fecha distinta al servicio: **rechazo hasta que se coteje documentación correspondiente**. En particular, PDF del 28/11 no debe considerarse validado automáticamente para auditoría del 01/12.
- El registro de velocidad/cartelería y GPS sigue siendo asistencia de auditoría; no sirve por sí solo para decisiones operativas de seguridad.

**Prohibido subir** nóminas, legajos reales, capturas con personal, boletines reservados o JSON de auditoría a GitHub público.
