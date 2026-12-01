# Regresión 0.8.3 · Carteles y boletines rectificados · 70/70
**Fecha de trabajo:** 30/11/2026 (ejecución GitHub Actions registrada el 01/12/2026 UTC).
**Rama:** `experimental-0830-cierre-integral-20261130`.

## Corrección
- La lista de precauciones del PDF ahora lleva un identificador documental `_documentoId` derivado del ID del boletín, conservando fecha/importación/archivo como referencias alternativas.
- La clave `controlKey0776` utilizada para Aviso/Inicio/Fin incorpora ese documento, y no solo la leyenda «PDF fecha», PK y velocidad.
- Evita atribuir a un boletín rectificado el resultado de cartelería controlada con una versión anterior del mismo día. No elimina ni renumera registros existentes: el control previo conserva su evidencia.
- Mantiene tres claves diferentes por precaución: Aviso, Inicio, Fin.
- Se respetan los prerrequisitos existentes: auditoría en curso, sentido válido, fecha de boletín concordante, cotejo confirmado, GPS reciente y PK con precisión evaluable. «No observado» no significa cartel faltante.

## Pruebas
- Workflow `46542202018`, job `142283518861`, commit con pruebas `9a7a87ef8a75a6ab65b287b5ca6e98064fee71eb`.
- **70 aprobadas / 70 totales / 0 fallidas**, incluyendo dos verificaciones de identidad documental y de tres etapas independientes. Chromium automatizado con datos sintéticos.
- No sustituye validación a bordo, ubicación efectiva de cartelería y documentación oficial vigente.

## Pendientes próximos
1. Ensayo dinámico de disparo de banda de aviso y de inicio/fin en **ambos sentidos** con boletines sintéticos, preservando incertidumbre GPS.
2. Validación de calidad de localización y carteles después de cortes largos o saltos de PK.
3. Panel de velocidades permanentes/provisorias y su representación por colores; límites más restrictivos en modo excepcional 50.
4. Trabajos de 24 horas e indicaciones de Transporte; tablas térmicas oficiales pendientes.
5. Prueba móvil y respaldo/recuperación. `main/index.html` no se modifica sin autorización.

**No se cambia la aplicación publicada ni se realiza fusión de la rama experimental.**
