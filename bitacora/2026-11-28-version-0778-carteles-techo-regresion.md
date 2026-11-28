# 28/11/2026 — 0.7.78 carteles asistidos por GPS y techo provisorio del boletín

## Alcance y procedencia
- Se analiza un respaldo local de auditoría (no publicado). Los hallazgos relevantes muestran que el día 28/11 se conservaban 8 filas de boletín (6 precauciones de velocidad, 2 clausuras PAN), pero el gráfico temporal tenía prácticamente todas las muestras sin techo `lp`, y en el PK de una precaución breve la incertidumbre del PK era muy superior a la precisión geográfica GPS.
- No se subió el respaldo real, dotación, legajos, nombres, coordenadas ni observaciones a GitHub. Todos los ensayos automatizados contienen datos sintéticos.

## Archivo de la versión
- **0.7.78 experimental**, publicado en `main` en `pruebas/gps-0778-carteles-techo-pk-experimental.html`, commit `24f71de11ba3d1c1298f622d4b5ceb25316d4f84`; se desarrolló previamente en rama `prueba-carteles-techo-0778-20261128`.
- No se reemplazó `index.html` de la estable 0.7.22; 0.7.74, 0.7.76 y 0.7.77 siguen separadas.

## Cambios
1. Conserva la reparación de 0.7.77 que devuelve el panel GPS a su pestaña y mueve exclusivamente el control manual a Herramientas.
2. Modifica el motor de carteles GPS en experimento: emplea intersección entre banda de incertidumbre PK y ventana documental, en lugar de exigir siempre PK ≤100 m para mostrar sugerencias. Sigue exigiendo GPS reciente, precisión GPS ≤25 m, auditoría en curso, fecha del boletín compatible y declaración explícita de cotejo del documento. Nunca acredita existencia o ausencia por geolocalización.
3. Cartel pequeño preventivo y grande de aproximación, con respuestas manuales. Si la estimación PK es deficiente, el aviso indica distancia **NOMINAL** e incertidumbre. No registra automáticamente «faltante»; un cierre sin verificar sólo se automatiza para PK de calidad básica y ventanas previamente presentadas.
4. Se agrega cuadro de **estado de activación** en GPS: indica falta de auditoría, cotejo, PDF del día, GPS/PK o candidato para explicar por qué no aparece el cartel.
5. Agrega gráfico marrón punteado del techo documental en función del **PK** tanto en Velocidades como en Gráficos ampliados, con ventana kilométrica dinámica. Superpone puntos GPS en colores diferenciados según precisión, sin unir muestras imprecisas ni asegurar velocidad de cumplimiento. El techo proviene exclusivamente del boletín de **la fecha de auditoría**, no de fuentes anteriores ni de interpolación GPS. El gráfico temporal anterior permanece para trazabilidad.
6. No modifica el PDF original ni las bases locales.

## Pruebas automatizadas
- Workflow GitHub Actions `Regresion carteles y techo 0778`; ejecución aprobada: https://github.com/joako2919/auditoria-ferroviaria/actions/runs/46189833249
- **43/43 comprobaciones aprobadas** en Chromium móvil simulado: ocho módulos, GPS visible y botones presentes, control manual en Herramientas, compilación de scripts, importador con 6 velocidades + 2 PAN, error real de duplicidad de numeración, creación SVG con rango documental, umbrales nominales de alertas en funciones sintéticas y decisión de aviso bajo incertidumbre.
- Las pruebas no avalan una detección exacta de carteles sobre vía ni demuestran notificación/vibración en Android real, persistencia end-to-end o funcionamiento al pasar a segundo plano. Pendientes de ensayo a bordo y calibración específica del PK.
- **No se promociona a estable.** No usar la app como sistema de seguridad operativa o para certificar infracciones.

## Antes de otra auditoría de prueba
1. Respaldar localmente la auditoría previa y no actualizar una auditoría en curso.
2. Abrir enlace nuevo de prueba `/pruebas/gps-0778-carteles-techo-pk-experimental.html`, comprobar título 0.7.78 y que GPS muestre Inicio y estado de alertas.
3. En Bases: confirmar boletín 28/11 (o el PDF oficial correspondiente al día del ensayo), sin sobreescribir registros históricos. En Velocidades: cotejar personalmente vigencia y límites y recién entonces marcar casilla.
4. Iniciar auditoría y seguir estados GPS/carteles con precisión declarada; no asumir que una sugerencia imprecisa ubica un cartel. Usar el procedimiento real de verificación física, sin distraerse de seguridad operativa.
5. Abrir Velocidades o Gráficos ampliados y comprobar techo por PK. La línea documental marrón es referencia y no verifica por sí sola el cumplimiento de velocidad.
6. Registrar errores con capturas no nominativas y respaldo privado. No divulgar archivos reservados.

## Pendientes previos conservados
- Tren regular anterior/demorado (caso 3070) y trenes especiales 200 pares/ impares.
- Legibilidad de Estadísticas, Informes y Herramientas, limpieza bloque gris obsoleto.
- Calibración PK, evento GPS_LOST, distinción de estación sin registro y pérdida GPS, exactitud de carteles y avisos en segundo plano.
