# Cierre de integración 0.8.3 experimental — dashboard, informe A4 y boletines

**Fecha de trabajo:** 30/11/2026 (GitHub Actions finalizó 01/12 UTC).

## Implementación confirmada
- Archivo experimental: `pruebas/auditoria-0830-cierre-integral-experimental.html` en rama `experimental-0830-cierre-integral-20261130`; mismo blob publicado como archivo aislado en `main/pruebas/` para GitHub Pages.
- `main/index.html` y `estable/auditoria-0800-base-operativa.html`: sin modificaciones (ambos conservan hash blob `db822565e73f284c61560ed6dd65d2bb9cd22785`).
- Dashboard integral: cobertura comparada H21 y velocidad GPS, porcentajes expresos, seis indicadores H21, carteles por estado sin atribuir ausencia física por no observación, detenciones, velocidades, cortes.
- Informe A4: detalles de movimientos/horarios, carteles, eventos, velocidades, permanencias estación, detenciones, novedades, cortes GPS y precauciones/PAN documentales; datos aislados por `auditId`.
- Boletines: transcripción manual de trabajos de 24 horas, indicaciones de Transporte y otras notas, guardada en `audit_bn_0837_anexos_boletines` vinculada al `id` del boletín de la fecha de la auditoría. El prefijo `audit_bn_` está incluido en el respaldo integral local existente. No se infieren límites, PK ni vigencia a partir de texto no verificado.
- Se mantiene la exigencia de cotejo explícito del PDF para habilitar evaluaciones automáticas; texto manual no activa alertas.

## Regresión
GitHub Actions sobre commit `21afcd47fc34ff18e7cf916f888bff544179c9e8`, workflow `46548701321`, job `142306120572`: **90/90 pruebas aprobadas, 0 fallidas**, Chromium 390×844, datos sintéticos, sin errores JS. Cuatro comprobaciones nuevas validan fecha de boletín, guardado de anexos, informe A4 y aislamiento/cobertura H21 y GPS.

## Enlace experimental
https://joako2919.github.io/auditoria-ferroviaria/pruebas/auditoria-0830-cierre-integral-experimental.html

La actualización de GitHub Pages puede demorarse. La ruta se publicó en `main`, pero la carga en vivo en celular no fue comprobada en esta sesión.

## Pendientes para promover a estable
1. Respaldar JSON privado antes de abrir experimental; ambas rutas de Pages comparten `localStorage`; nunca usar simultáneamente dos versiones con auditoría activa.
2. Verificar visualmente Samsung S22: dashboard completo, anexo de boletines y A4 impreso/exportado con un servicio real.
3. Auditoría GPS física Retiro–Villa Rosa: cobertura de 23 estaciones, Tierras Altas, interrupciones, segundo plano, carteles y velocidades con documentación cotejada.
4. Confirmar con documentación oficial los datos térmicos por PK y disposiciones aplicables antes de automatizar reglas.
5. Solo después de aceptación del auditor y pruebas de terreno considerar promoción de `main/index.html`; mientras tanto, 0.8.0 permanece estable.

No publicar nóminas, legajos, boletines restringidos ni respaldos reales en GitHub.
