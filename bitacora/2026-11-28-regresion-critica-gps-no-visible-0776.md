# Incidencia crítica 28/11/2026 — pestaña GPS sin controles en 0.7.76

**Estado:** ABIERTA / BLOQUEANTE. No se ha acreditado corrección ni validación en Android.

## Evidencia reportada
- Captura del celular a las 14:38 del 28/11/2026, edición «CANDIDATA INTEGRAL 0.7.76».
- Pestaña **GPS** resaltada, pero **no se muestra** la tarjeta «Seguimiento de circulación · GPS», ni los botones «Iniciar / reanudar GPS automático», «Cerrar y archivar auditoría», «Exportar respaldo JSON» ni el estado de seguimiento.
- Sólo aparecen tarjeta «En línea» y sección plegable «Detenciones: registro manual de respaldo». Esto impide iniciar la auditoría GPS en terreno.
- El usuario ha decidido volver a versión anterior para registrar recorrido. La importación del boletín del 28/11 se había corregido en 0.7.76, pero no se ha validado que la versión anterior incorpore esa base para la sesión.

## Inspección preliminar del archivo actual
- El HTML experimental `pruebas/gps-0776-carteles-doble-ventana-experimental.html` **contiene en su estructura** `<section id="autoPanel0728">` y botones `autoStart0728`, `autoClose0728`, `autoBackup0728`.
- La navegación `data-tab="gps"` apunta a `#autoPanel0728`. CSS `body.app0733 main.wrap>section.panel` oculta paneles no activos y la regla `body.app0733[data-view=gps] #autoPanel0728` debería volver a mostrarlos.
- **No se ha reproducido aún en navegador real**, por lo que la causa precisa (estado DOM, jerarquía tras montaje, CSS, secuencia/errores JS o caché) es una hipótesis pendiente, y sería incorrecto afirmar que el módulo está eliminado del código.
- La corrección PDF recién publicada sólo modificó el delimitador de sección en el importador y no los identificadores del GPS; se debe investigar una regresión previa de integración/visibilidad antes de atribuirle causalidad.

## Plan de corrección prioritaria
1. Reproducir pulsación de GPS después de Servicio y Dotación en Chrome Android, con y sin auditoría iniciada; revisar DOM real de `#autoPanel0728`, sus ancestros, `display`, `visibility`, `hidden` y errores JS.
2. Comparar con la versión anterior funcional y localizar el primer commit en que el panel desaparece. No tocar `index.html` estable.
3. Reparar en rama experimental separada, preservando eventos, H-21, cartelería automática, importación correcta del boletín 28/11, importadores, backups y claves de almacenamiento.
4. Regresión obligatoria de 8 pestañas, especialmente **Servicio → Dotación → GPS (botón inicio visible y ejecutable) → Velocidades → Estadísticas → Informe → Herramientas → Bases** y navegación de regreso.
5. Verificar inicio/pausa/cierre de GPS, permisos Android y datos guardados sin Internet; confirmar que no se borra ni contamina otra auditoría. Probar boletín y alertas en paralelo.
6. Sólo declarar solucionado cuando se haya probado en móvil; preservar 0.7.76 como evidencia, no reemplazar en pleno recorrido sin coordinación.

## Medida transitoria segura
El usuario podrá usar versión previa sólo para funciones comprobadas; **no presumir** vigencia del boletín del 27/11 para el 28/11 ni validez automática de las precauciones provisorias si dicha versión no logra incorporar el boletín actual. Cotejo operativo con documento oficial por canales autorizados. No borrar bases, registros, ni caché/localStorage para intentar reparar la vista.

**Prioridad:** antes de nuevas funciones o limpieza de interfaz, restaurar el módulo GPS. **Notas de regresión:** una prueba de funciones de cálculo o cartelería no equivale a una prueba de apertura de pestañas en Android.
