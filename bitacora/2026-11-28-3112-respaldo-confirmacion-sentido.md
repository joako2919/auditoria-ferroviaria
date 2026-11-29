# Auditoría del 3112 · confirmación del problema de sentido a partir de respaldo privado
Fecha del servicio: 28/11/2026. Análisis: 28/11/2026 (horario local).
**Privacidad:** los nombres/legajos, coordenadas y contenido íntegro del respaldo original no se subieron a GitHub. Se documentan exclusivamente resultados técnicos anonimizados. El respaldo se conserva localmente por el inspector.

## Datos verificados en el respaldo original
- Servicio 3112; auditoría persistida como **sentido descendente**, Villa Rosa → Retiro, cerrada a las 22:02:56 (hora Argentina).
- **6 movimientos** de estaciones, en secuencia: Villa Rosa 21:07:23, Cecilia Grierson 21:15:07, Del Viso 21:20:44, Manuel Alberti 21:24:43, Tortuguitas 21:28:00 y Tierras Altas 21:31:45. Desde allí no se registraron movimientos automáticos.
- **619 muestras de velocidad GPS** en la sesión, desde 21:06:51 (PK 51/944) hasta 22:02:53 (PK 21/266); el GPS siguió tomando progresivas después de Tierras Altas. El corte de registro de estaciones no equivale a corte total de GPS.
- **Cambio de reglas asociado a 21:33:47, en PK 38/004:** las primeras 307 muestras contienen `rule:DES-G01`; las siguientes 288 muestras `rule:ASC-G03` y luego 24 muestras `rule:ASC-E08`, finalizando con `ASC-G03`. El sentido persistido de la auditoría siguió siendo `desc`.
- Se observan en el historial **20 muestras con techo provisorio 30 km/h y 11 muestras con techo 40 km/h**, ambas asociadas a regla ASC. Por ello NO se puede tratar estas comparaciones como verificaciones válidas de la vía descendente.
- **1 registro de control de cartel** quedó almacenado en el servicio 3112: cartel FIN de restricción ASC 31/480→32/200, etiquetado paradójicamente como servicio DESC, con resultado `no_controlado`. No confirma ni presencia ni ausencia física de cartel.
- Hubo eventos de continuidad GPS, incluidos cortes después de 21:33, pero también lecturas antes, durante y después de éstos. Los cortes no explican por sí solos la inversión DES→ASC.
- El identificador de versión `0.7.74` que porta el respaldo procede del exportador heredado; las capturas de campo son de 0.7.78, por lo que el metadato NO acredita la versión exacta del código al momento de registrar cada muestra.

## Causa revisada en HTML 0.7.78
El módulo GPS define `group=() => direction076.value` y ordena estaciones por ese selector. El módulo de velocidad usa `function direction(){return direction076.value === 'desc'?'desc':'asc'}`; los carteles usan el mismo selector. El gráfico ampliado usa `ordered076()`, que también consulta el selector visual. Si se modifica/desincroniza durante auditoría descendente, los cuatro subsistemas interpretan la dirección errónea. El detector GPS aplica filtro `i<prior || i>prior+2`, que rechaza consecutivas que perciba como «retrocesos». El respaldo confirma el cambio DES→ASC, pero no contiene historial de cambios UI que identifique qué acción exacta alteró el selector.

## Acción correctiva experimental
- Implementación candidata **0.7.79** en rama `prueba-sentido-carteles-0779-20261128`; archivo `pruebas/gps-0779-sentido-unificado-experimental.html`.
- Durante una auditoría activa la dirección persistida es fuente única para secuencia GPS de estaciones, gráfico H21, carteles y comparador de velocidades. El selector no redefine el sentido de un recorrido activo.
- Si falta dirección o contradice la paridad del tren, suspender inferencias automáticas; no inventar registros ni borrar muestras. Asegurar que los controles físicos de la vía contraria no sean archivados.
- Corregir botones visibles en alerta pequeña: aplicar prioridad `hidden`.
- Regresión Chromium con caso 3112 sentido desc, selector visual asc, tramo Tierras Altas→Grand Bourg y descarte documental de carteles ascendentes; conservar las pruebas anteriores.

## Restricciones
No publicar el archivo de respaldo reservado ni utilizar alertas experimentales para seguridad ferroviaria. Las versiones 0.7.22 estable y 0.7.78 publicada no se modificaron en esta fase.
