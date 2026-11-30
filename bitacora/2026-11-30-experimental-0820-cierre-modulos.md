# 30/11/2026 — 0.8.2 experimental, cierre de limpieza transversal

## Pedido del auditor
Avanzar un escalón real antes de la próxima auditoría, sin reproducir parcialidades ni repetir importaciones ya hechas. Reconciliar pedidos del 26–30/11 contra 0.8.1. No modificar `main/index.html` (0.8.0 estable).

## Incorporado en 0.8.2 (candidata)
- **Servicio / navegación:** conservar seis módulos principales y accesos auxiliares a Informe y Herramientas. Cabecera 0.8.2 experimental. No cambia H21 ni la asignación de dotación.
- **Dotación:** mantener selector y fuentes locales. Sin publicación de legajos ni nóminas.
- **GPS:** preservar recuperación e indicador de continuidad 0.8.1; el panel de GPS ya no muestra el botón de respaldo duplicado. El respaldado integral sigue en Herramientas.
- **Bases:** importadores Excel/PDF/JSON conservados. La verificación documental del boletín se presenta como ventana de cotejo en Velocidades.
- **Velocidades:** ventana con archivo, fecha, recuento de velocidades/PAN, vía, PK y velocidad documental. Para habilitar evaluación requiere servicio, coincidencia de fecha y confirmación humana explícita. Cambiar de auditoría invalida confirmación. El checkbox técnico anterior permanece oculto, porque la lógica histórica de alertas lo necesita. Esta verificación es efímera: se reitera al abrir una nueva sesión/página.
- **Alertas:** controles de prueba de sonido y vibración en Herramientas; no se modifican alarmas activas ni se atribuye ausencia física por GPS.
- **Estadísticas:** banner violeta y tendencia retirados de área operativa y reubicados en Estadísticas, conservando seguimiento e historial. Sexto indicador amarillo indica **movimientos sin comparación H21**, no atraso, sin confundir con verde/naranja/rojo ni el violeta histórico.
- **Informes:** la columna de diferencias en el panel H21 usa presentación `±m:ss` en lugar de segundos sueltos (la representación de datos interna sigue en segundos). Informe A4 original y exportaciones conservados; todavía no tienen nueva auditoría exhaustiva.
- **Herramientas:** concentrar ajustes/test de sonido, estado técnico, acceso a respaldo y restauración. Ocultar el recuadro `En línea` que ocupaba pantalla sin borrar la verificación interna de conectividad.
- **Novedades:** selector vertical de referencia filtrable por PK/estación, con campo libre original conservado; no incluye la ex estación Scalabrini Ortiz como parada. No crea eventos hasta pulsar `Registrar novedad`.

## Evidencias y regresión
- GitHub Actions `.github/workflows/regresion-0820.yml` ejecuta Chromium con viewport móvil 390×844 y datos totalmente sintéticos.
- Primera ejecución con fallo de prueba por buscar **visible** un botón que está en una solapa inicialmente oculta. Test corregido para comprobar existencia del elemento y luego interacción.
- Corrida posterior: **37/37 aprobadas**, incluidas navegación de ocho áreas, reubicaciones, cotejo del boletín, confirmación explícita, invalidación al cambiar auditoría, integridad de claves de base y ausencia de errores JS.
- Otras pruebas para buscador vertical y amarillo incorporadas al mismo script; **registrar resultado final de GitHub Actions antes de considerar publicada/usable la 0.8.2**.

## Pendientes reales y límites (no declarar cerrados)
1. Reconocimiento GPS en recorrido Retiro–Villa Rosa en ambos sentidos; continuidad real posterior a Tierras Altas; recuperación al volver de segundo plano y cortes prolongados.
2. Validación de triple aviso/inicio/fin de carteles y velocidades frente a PDF/PK/sentido, calidad GPS, vigencia, cotejo humano y presentación móvil.
3. Curvas de velocidad H21 permanente (negro punteado), provisoria (marrón punteado) y real GPS, con fuentes y rangos correctos; no demostrar infracciones con datos inciertos.
4. Auditoría completa de Informe A4: todas las novedades, diferencias, permanencias, interrupciones, carteles y velocidades con datos separados por servicio/fecha.
5. Revisar obsolescencia del bloque gris vertical de Velocidades sin eliminar información útil; mejorar accesibilidad visual de todos los gráficos en Samsung S22.
6. Trabajos de 24 horas e indicaciones de Transporte de boletín: lectura, conservación y visualización.
7. Smoke test completo de auditoría operativa (no sintética) y revisión de dato histórico y respaldo JSON.

## Seguridad operacional y privacidad
- La 0.8.2 no debe cambiar jamás el índice estable 0.8.0 antes de aprobación y prueba real.
- Aunque URLs distintas de Pages, ambas versiones comparten origen y `localStorage` en el teléfono. Exportar respaldo JSON antes de prueba, no abrir auditorías simultáneas, no borrar datos del sitio.
- No subir archivos reales de dotación, copias JSON ni boletines reservados a repositorios públicos. Ningún ejemplo de prueba publica nombres ni legajos.
- Avisos GPS/cartelería no sustituyen documentación oficial, observación directa ni decisiones de seguridad ferroviaria.
