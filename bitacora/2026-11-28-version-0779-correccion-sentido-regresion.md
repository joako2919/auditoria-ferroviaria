# 28/11/2026 — versión experimental 0.7.79: dirección única auditada, GPS y carteles

## Evidencia de campo (sin datos empresariales)
- El respaldo privado del tren 3112 del 28/11 (Villa Rosa → Retiro, descendente) contiene **619 muestras GPS** y solo **6 movimientos** hasta Tierras Altas 21:31:45; la velocidad/PK siguió registrándose hasta 22:02:53.
- **21:33:47** se observa un cambio de regla **DES → ASC**, aunque el sentido persistido de la auditoría es `desc`. A partir de entonces se omitieron estaciones posteriores y aparecieron ventanas de carteles de la vía contraria. Un registro de cartel ascendiente (FIN 31/480–32/200) quedó almacenado como **no controlado** dentro de la sesión descendente; NO se cuenta como visto o ausente.
- El respaldo original (incluidos datos de dotación y coordenadas) se mantiene fuera de GitHub; esta bitácora registra solamente resultados técnicos.

## Cambio experimental 0.7.79
Archivo separado en main: `pruebas/gps-0779-sentido-unificado-experimental.html`, publicado mediante commit `588c0d91be19a22da065e3dd5a97525775f5fb3e`. No sustituye `index.html` estable ni otras versiones.
- GPS (secuencia de estaciones): durante auditoría activa el sentido proviene de `active.direction`, no del selector `direction076` que puede cambiar.
- Gráfico de marcha H21: orden y tramo de estaciones de `active.direction`; evita que la gráfica del 3112 aparezca «Pablo Nogués → Villa Rosa» por selector invertido.
- Motor de velocidades y cotejo: utiliza sentido activo persistido y rechaza inferencias automáticas si falta sentido válido o contradice la paridad del tren, conservando muestras GPS.
- Ventanas de carteles: filtrado por sentido activo de auditoría, con verificación de paridad de 2xx especiales y 3xxx regulares; impide archivar como control válido un cartel de la vía opuesta. Si hay contradicción, no produce controles automáticos.
- Ventana pequeña: corregida ocultación de botones hasta estado de control visual grande; controles previos se conservan sin falsificar.
- Gráfico de techo PK: conserva delimitación documental por sentido activo del recorrido.

## Pruebas
Regresión Chromium con datos **sintéticos** sobre el conjunto de mejoras 0.7.74→0.7.78 y cinco controles nuevos sobre 3112:
1. tren 3112 descendente con selector visual cambiado a ascendente: se mantiene dirección desc;
2. descarta candidato de precaución ascendente y selecciona solo descendente;
3. Grand Bourg es admitida después de Tierras Altas sin «fuera de secuencia»;
4. gráfica Marcha y H21 usa el orden Villa Rosa → Grand Bourg, no orientación opuesta;
5. numeración contradictoria (ej. 3111 con `desc`) se rechaza.
**Resultado aprobado: 48/48** (ejecución GitHub Actions https://github.com/joako2919/auditoria-ferroviaria/actions/runs/46210531904).
No se usaron datos de dotación reales ni el respaldo original en CI.

## Límites y continuidad
No valida todos los cambios de selector en Android, ni GPS nativo en segundo plano, ni posición física del cartel con tolerancia PK. Mantener carácter experimental. Conservar respaldo del 3112; no reescribir marcas de estaciones ausentes ni convertir alertas antiguas del sentido opuesto en controles. Próximas pruebas de campo deben empezar en una auditoría nueva, ya con versión 0.7.79, con boletín oficial cotejado, sin cambiar versión a mitad de servicio. Antes de distribuir debe completarse regresión y ensayos Android reales.
