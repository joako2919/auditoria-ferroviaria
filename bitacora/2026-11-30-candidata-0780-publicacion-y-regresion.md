# 2026-11-30 — Candidata 0.7.80 RC, publicación aislada y regresión

## Objetivo
Preparar una versión experimental para auditar el 01/12/2026, consolidando la corrección del sentido del servicio e indicadores de velocidad por PK, sin sustituir la aplicación estable.

## Antecedentes de campo (datos resumidos, sin información reservada)
- 28/11: los servicios 3071, 3093, 3095 y 3112 se utilizaron como respaldo histórico de pruebas.
- 3112, descendente Villa Rosa → Retiro: el detector de estaciones se detuvo tras Tierras Altas aunque el módulo GPS conservó muestras. La investigación de 0.7.79 identificó desacople entre selector visual y sentido guardado. No reconstruir artificialmente registros faltantes.
- 0.7.78: aviso pequeño y ventana grande para carteles; gráfico de techo documental de velocidades provisionales por PK; se detectaron inconvenientes de superposición/legibilidad y dudas sobre carteles de vía contraria.

## Cambios controlados
- Base: rama experimental de 0.7.79, con sentido de auditoría unificado en GPS, señalización y gráficos.
- 0.7.80 RC: identificación de candidata diferenciada y vista general SVG de techos por PK adaptable a pantalla angosta. Gráfico ampliado disponible para lectura detallada.
- No se alteró `index.html` ni se reemplazó la versión estable.
- Archivo publicado de forma independiente en `pruebas/gps-0780-candidata-regresion.html` sobre `main`.
- Rama original de desarrollo y pruebas: `candidata-0780-regresion-20261130`.

## Prueba de regresión
- Workflow: `regresion-consolidacion-0780.yml`, GitHub Actions, ejecución 46424646968.
- Resultado: **52 de 52 comprobaciones aprobadas** en Chromium móvil simulado.
- Incluye continuación tras Tierras Altas, selector opuesto al sentido de sesión, filtrado de cartelería, navegación y controles de avisos pequeño/grande, además de SVG PK.
- Alcance: comprobación de software y DOM con datos simulados. **No acredita posición física real, presencia de carteles, exactitud de PK ni operación con GPS Android real.**

## Validación de campo pendiente antes de declarar estable
1. Iniciar auditoría nueva con sentido ascendente y descendente, y confirmar persistencia del sentido aun al cambiar de pestaña.
2. Descendente 3112: verificar continuidad de estaciones a partir de Tierras Altas hasta Retiro sin registrar datos inventados.
3. Confirmar que no aparezcan carteles de la vía opuesta, duplicados, avisos grandes fuera de secuencia ni controles dentro del aviso pequeño.
4. Cotejar boletín vigente por procedimientos habituales: techos y rangos documentales de PK; validar visualmente comienzo y fin de precaución.
5. Probar interrupción y recuperación de GPS y conservar siempre controles manuales.
6. Confirmar que historial y respaldos JSON permanezcan íntegros sin sincronización ni exposición accidental de datos privados.

## Criterio de salida
**0.7.80 RC — aprobada en regresión automática; pendiente verificación en circulación real.** Mantener estable sin cambios hasta validar estos puntos. No usar controles orientativos de la app para decisiones de seguridad ferroviaria.

## Trazabilidad
- Regresión 0780: https://github.com/joako2919/auditoria-ferroviaria/actions/runs/46424646968
- Commit aislado publicado: https://github.com/joako2919/auditoria-ferroviaria/commit/693286939bf47f0c2233c839c5f52de7cf4942fa
- Ruta experimental GitHub Pages: https://joako2919.github.io/auditoria-ferroviaria/pruebas/gps-0780-candidata-regresion.html

Los archivos de respaldo JSON originales, nombres/legajos y coordenadas no forman parte de esta bitácora pública.
