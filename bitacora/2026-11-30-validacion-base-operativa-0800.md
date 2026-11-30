# Consolidación de base operativa · 30/11/2026

## Decisión de versionado
- **Publicada 0.7.22**: se conserva intacta como respaldo histórico. Su index.html no ofrece importador Excel de personal.
- **Candidata 0.8.0**: archivo `estable/auditoria-0800-base-operativa.html`, aislado en la rama `validacion-dotacion-0800-20261130`; **no** es aún versión estable declarada.
- Las funciones experimentales GPS, sentido de vía, carteles y gráfico requieren confirmación a bordo antes de promoción.

## Revisión del importador de dotación
- El código de la 0.8.0 acepta `.xlsx`, `.xls`, PDF de texto y `.json`, con vista previa y confirmación manual antes de guardar.
- Se distinguen Conductor, Ayudante y Guardatrén. Una hoja genérica «Personal de conducción» no se considera automáticamente «Conductor». Si una hoja no contiene la función, queda sin clasificar hasta que se verifique; no asignar una hoja mixta a un solo cargo.
- El PDF solo se procesa como texto extraíble. PDF escaneado no está soportado; Excel y PDF pueden requerir conectividad para cargar bibliotecas.
- La base se guarda en el navegador que importa, no en GitHub ni en servidor remoto.

## Pruebas sintéticas
Se ejecutaron en una verificación aislada **6 de 6** casos favorables: Excel de tres grupos; Excel con función por fila; hoja sin función; JSON por cargo; PDF con rol, nombre y legajo en una línea; lector Excel con biblioteca simulada. Se agrega `tests/regresion-dotacion-0800.cjs` para repetirlas con dos verificaciones de rechazo de archivo inválido y archivo mayor de 12 MB.
**Resultado actualizado 30/11/2026:** se recuperó el archivo de pruebas guardado en GitHub y se ejecutó contra el HTML de la rama con un entorno de ejecución JavaScript simulado: **8 aprobadas / 8, 0 fallidas**. Se incluyen los seis casos anteriores y dos validaciones de rechazo (extensión no admitida, archivo >12 MB). Esto **no equivale** a una ejecución en navegador ni a probar un documento real de dotación.

## Condiciones antes de declarar la 0.8.0 estable
1. Ejecutar `node tests/regresion-dotacion-0800.cjs` y las regresiones anteriores sin fallos.
2. Probar importación real de planilla Excel y PDF de dotación, revisar vista previa, función, nombre, legajo y persistencia tras recarga.
3. Verificar compatibilidad de respaldos locales y mantener datos históricos intactos.
4. Confirmar marcha completa, sentido de circulación, carteles de la vía auditada y gráfica sin cortes con evidencia de prueba.
5. Publicar solo después de aceptación explícita, manteniendo 0.7.22 recuperable.

**No cargar nóminas o datos personales reales en el repositorio.**
