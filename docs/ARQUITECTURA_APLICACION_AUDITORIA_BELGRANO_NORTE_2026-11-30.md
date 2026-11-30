# Arquitectura de la aplicación — Auditoría de Circulación Ferroviaria
## Línea Belgrano Norte · Diseño base y evolución prevista

**Fecha:** 30 de noviembre de 2026  
**Estado:** Documento técnico de arquitectura v1.0, para revisión; no es una aprobación operativa ni una implementación de nube.  
**Rama de trabajo:** `experimental-0830-cierre-integral-20261130`  
**Fuente de requisitos:** conversaciones de desarrollo y [GitHub incidencia #10 (28/11/2026)](https://github.com/joako2919/auditoria-ferroviaria/issues/10).  
**Objetivo:** documentar la arquitectura **actual (AS-IS)** y la arquitectura **propuesta (TO-BE)**, junto con un camino de migración que no afecte las auditorías ni los respaldos existentes.

> Regla de proyecto: cerrar y validar la web actual antes de habilitar sincronización central, distribución a varios inspectores, GPS nativo en segundo plano o integración de Jefatura. No modificar `main/index.html` sin autorización, respaldo y regresión.

---

## 1. Resumen ejecutivo

La herramienta registra **una auditoría por fecha y servicio** sobre la Línea Belgrano Norte, entre **Retiro y Villa Rosa**, con **23 estaciones**. Compara movimientos reales de arribo/partida/paso con el Itinerario H21; registra dotación, paradas extraordinarias, observaciones, carteles, precauciones y velocidades GPS, con informes y gráficos. La estación Aristóbulo del Valle requiere tratamiento diferencial de geolocalización.

**Hoy** la versión experimental 0.8.3 es esencialmente **una aplicación web HTML/JavaScript de una página**, con datos en el almacenamiento del navegador del dispositivo y exportaciones JSON/PDF. Su alojamiento en GitHub Pages sirve archivos de la aplicación; **GitHub no es el servidor de auditorías ni la nube privada**. No hay backend de sincronización ni portal de Jefatura implementados.

**La evolución propuesta** tiene tres ámbitos separados: **inspector y captura local**, **plataforma privada central con controles de acceso y sincronización**, y **Jefatura con consulta, análisis y exportación autorizadas**. Mantiene operación offline y respaldo integral JSON en el dispositivo.

---

## 2. Arquitectura actual (AS-IS) — implementación verificada en el HTML experimental

```mermaid
flowchart TB
  subgraph UI["Dispositivo del inspector · navegador móvil"]
    NAV["Navegación: Servicio · Dotación · GPS · Bases · Velocidades · Estadísticas
+ Informe y Herramientas"]
    SVC["Auditoría: fecha, tren, cabeceras, dotación, H21"]
    GEO["Geolocalización: watchPosition · 23 estaciones · PK estimado"]
    OPS["Observaciones, detenciones, carteles, precauciones y modo 50 km/h"]
    REP["Gráficos, estadísticas, informe A4, exportación JSON"]
    DB[("localStorage del navegador
sesiones, movimientos, novedades,
boletines, bases y series GPS")]
    NAV --> SVC
    NAV --> GEO
    NAV --> OPS
    SVC --> DB
    GEO --> DB
    OPS --> DB
    DB --> REP
  end
  STATIC["GitHub Pages
entrega de HTML/CSS/JS"] --> NAV
  INPUT["Importaciones locales
PDF / Excel / JSON"] --> SVC
  INPUT --> OPS
  REP --> OUT["Archivo JSON de respaldo /
PDF A4 descargable"]
```

### Módulos actuales y responsabilidades

| Capa / módulo | Función principal | Estado 0.8.3 |
|---|---|---|
| Servicio y H21 | Selección de tren, fecha, régimen, origen/destino, hora planificada | Implementado; controles en validación |
| Dotación | Inspector, conductor, ayudante, guardatrén, locomotora, formación | Implementado con bases locales privadas |
| GPS | Reconocer estaciones, capturar horas, recuperar cortes y aproximar PK | Experimental; no garantiza segundo plano |
| Velocidades | GPS real, referencia H21, cautelas provisorias; advertencias sujetas a precisión | Experimental; no certificar infracciones automáticamente |
| Carteles | Aviso / inicio / fin; visto, no observado, no controlado, anomalías | Asistencia GPS + constatación humana, en validación |
| Modo excepcional 50 km/h | Activación por disposición de Transporte; suspensión temporal H21 horario; GPS/carteles activos | Incorporado experimental; tablas térmicas/Pks pendientes |
| Novedades/detenciones | Observaciones, dictado asistido, referencia por estación/PK y detenciones >10 s | Implementado experimental |
| Estadísticas/gráficos | Clasificaciones por colores, H21 teórico punteado, real, cobertura, tendencias | En revisión de legibilidad e integridad |
| Informe | Informe A4 y respaldo JSON por servicio, totales y trazabilidad | Parcial; falta prueba exhaustiva |
| Bases | Itinerarios H21/H22, velocidades, señales, boletines; importación PDF/Excel/JSON | Preservadas; validación documental requerida |
| Herramientas | Respaldo/recuperación, sonido, controles auxiliares | Operativas según alcance experimental |

**Dependencias verificables:** el HTML posee JavaScript integrado, uso de `navigator.geolocation.watchPosition`, `localStorage` y exportaciones locales. No se encontró servicio remoto de sincronización, IndexedDB ni service worker en el código examinado. La caché offline y el seguimiento GPS en segundo plano **no están garantizados** en este modelo.

### Identificadores de almacenamiento local — ejemplos reales

- `auditoria_bn_0728_sesion`: sesión/auditoría activa, estado y modo excepcional.
- `auditoria_bn_0728_historial`: auditorías archivadas.
- `auditoria_bn_0728_records`: movimientos y controles de carteles asociados a `auditId`.
- `auditoria_bn_0732_speed_history_<auditId>`: series de velocidad/PK por auditoría.
- `audit_bn_bulletins_079`: boletines PDF procesados y guardados localmente.
- `audit_bn_bases_private_v075`: bases privadas importadas.
- Otras claves de configuración, H21, formación, observaciones y estado se mantienen por compatibilidad.

**Advertencia:** dos páginas de GitHub Pages con el mismo origen comparten el mismo `localStorage`, aunque usen distintas rutas. No iniciar auditorías simultáneas en versiones diferentes ni borrar la caché del navegador. Los datos reales no deben subirse al repositorio público.

---

## 3. Arquitectura objetivo (TO-BE) — la triangulación solicitada el 28/11

```mermaid
flowchart LR
  subgraph INS["INSPECTOR · teléfono"]
    A["App móvil de auditoría"]
    L[("Almacén local cifrado o protegido
cola de eventos + bases vigentes")]
    J["Respaldo JSON descargable"]
    A <--> L
    L --> J
  end
  subgraph CLOUD["NUBE PRIVADA CENTRAL · acceso autenticado"]
    AUTH["Identidad y roles
Inspector / Jefatura / Administrador"]
    API["API HTTPS / sincronizador
validación · idempotencia"]
    DATA[("Base estructurada de auditorías
movimientos · GPS · carteles · novedades")]
    FILES[("Repositorio privado de archivos
boletines · respaldos · PDFs")]
    LOG["Bitácora inmutable de cambios
integridad · versiones · exportaciones"]
    AUTH --> API
    API --> DATA
    API --> FILES
    API --> LOG
  end
  subgraph HEAD["JEFATURA · navegador autorizado"]
    PORTAL["Panel web: búsqueda por fecha, tren,
inspector y tramo · gráficos · informes"]
  end
  L <-->|"Sincronizar cuando haya conexión
confirmación de recepción"| API
  PORTAL <-->|"Solo datos permitidos y exportaciones"| API
```

**No está construida.** La propuesta es tecnológica y funcional; todavía no se ha elegido proveedor ni creado una base de producción. GitHub Pages no debe contener datos personales ni información reservada.

### Principios obligatorios

1. **Offline primero:** toda acción se guarda en el teléfono antes de intentar transmitirla. Sin conexión, la auditoría continúa y los envíos quedan pendientes.
2. **No perder el original:** un evento tiene `auditId` y `eventId` estables; las correcciones son versiones adicionales, no sobrescrituras silenciosas.
3. **Sin duplicaciones:** API con idempotencia y reintentos; confirmar servidor únicamente tras persistencia e integridad comprobadas.
4. **Separación por identidad:** el inspector consulta lo autorizado; Jefatura accede solo a su ámbito; administrador tiene funciones limitadas por políticas.
5. **Privacidad:** autenticación, cifrado en tránsito y reposo, permisos mínimos, 2FA recomendado, retención y respaldo; evaluación jurídica/organizacional conforme a normativa argentina aplicable, incluida Ley 25.326.
6. **Documentación operativa versionada:** H21/H22, señales, boletines, precauciones y disposiciones con vigencia, fecha, sentido y fuente. Las tablas de temperatura de vía y tramos 50 km/h no se infieren ni se cargan sin validación.
7. **No confundir datos:** «no visto» ≠ «faltante comprobado»; GPS impreciso ≠ infracción; falta de registros ≠ cumplimiento.
8. **Herramienta de auditoría, no sistema de seguridad ferroviaria:** nunca sustituye RITO, itinerario, señalización, instrucciones de Transporte ni límites oficiales.

---

## 4. Flujo de una auditoría y cambio excepcional 50 km/h

```mermaid
stateDiagram-v2
    [*] --> Configuracion
    Configuracion --> EnCurso: validar tren, fecha y dotacion
    EnCurso --> Modo50: orden Transporte + referencia + confirmacion
    Modo50 --> EnCurso: levantamiento + referencia + confirmacion
    EnCurso --> Cerrada: cerrar / archivar
    Modo50 --> Cerrada: cerrar / archivar
    Cerrada --> [*]
    note right of EnCurso
      Movimientos reales / H21,
      detenciones, GPS, carteles
    end note
    note right of Modo50
      No generar nuevas diferencias H21.
      Auditar velocidades y carteles.
      Respetar limites inferiores.
    end note
```

- **Inicio:** identificar inspector, servicio, H21, sentido y cabeceras; generar `auditId` único.
- **Normal:** comparar horario real/teórico solo con evidencia válida; registrar GPS, detenciones, carteles y novedades.
- **Modo 50:** registrar disposición de Transporte, hora y autor; suspender nuevos movimientos H21, mantener velocidad/carteles y registrar transiciones. No reconstruir lo no observado.
- **Cierre:** archivar y exportar respaldo; en arquitectura futura, iniciar conciliación privada y mostrar estado real de sincronización.
- **Consulta:** dashboard e informe por auditoría, sin mezclar datos de servicios previos ni inferir cumplimiento.

### Esquema de datos objetivo (propuesta, no implementado)

- `audit`: `auditId`, `inspectorId`, `fechaServicio`, `tren`, `sentido`, `origen`, `destino`, `versionItinerario`, `estado`.
- `audit_event`: `eventId`, `auditId`, `tipo`, `occurredAt`, `recordedAt`, `source`, `revision`, `confidence`, `payload`. Tipos: movimiento, parada, novedad, cartel, disposición excepcional.
- `gps_sample_batch`: `auditId`, `batchId`, secuencia temporal, precisión, velocidad y PK estimado; separada del resumen de movimientos para contener tamaño.
- `document_version`: `docId`, tipo, hash, fecha/vigencia, versión, fuente, alcance, estado de validación, ubicación privada.
- `sync_receipt`: `auditId`, lote recibido, checksum, hora confirmación, errores/conflictos y versión de servidor.
- `audit_export`: PDF/JSON, versión, trazabilidad, custodio y acceso autorizado.

El modelo de datos se debe compatibilizar con las estructuras existentes mediante **migración aditiva** y pruebas de restauración, nunca mediante borrado de `localStorage`.

---

## 5. Orden de implementación — sin afectar la prueba operativa de mañana

| Fase | Objetivo | Criterio de salida |
|---|---|---|
| **A. Cierre 0.8.3 web** | GPS, carteles, velocidades, modo 50, estadísticas, informe A4, importadores, respaldo | Regresiones aprobadas + prueba móvil real + lista de limitaciones |
| **B. Contratos y modelo de datos** | IDs estables, esquema versionado, cola de sincronización, estados y migraciones | Exportación/restauración verificadas y datos históricos intactos |
| **C. Nube privada piloto** | Autenticación, API, base, almacenamiento de archivos, permisos, respaldo | Caída de red, reintento, conflicto, recepción confirmada y privacidad probadas |
| **D. Portal Jefatura** | Búsquedas, estadísticas globales, descarga autorizada y auditoría de accesos | Aislamiento por roles y conciliación con datos de inspector |
| **E. Distribución controlada** | Varios inspectores, permisos institucionales y posible captura GPS nativa | Evaluación de seguridad y pruebas en distintos teléfonos |

**Decisión técnica diferida:** Supabase, Firebase u otra infraestructura privada son alternativas a evaluar por costos, seguridad, administración y requisitos de la organización. No seleccionar ni conectar ninguna sin autorización específica.

---

## 6. Pruebas de aceptación por arquitectura

**App actual:** recuperación tras corte GPS, sentido asc/desc, 23 estaciones, Aristóbulo del Valle, separación de `auditId`, historiales, precisión PK, vigencia documental, carteles sin inferencias falsas, excepciones 50 km/h, diferencias `m:ss`, impresiones A4, respaldo JSON y restauración; sin exponer personal.

**Nube futura:** modo avión y reconexión, interrupción de cargas, reintentos idempotentes, dos dispositivos, duplicados, cambios de H21, auditoría cerrada, cuotas de almacenamiento, restauración y fuga de datos por roles. Indicador **Pendiente / Enviando / Sincronizado con hora / Error**: no usar solo `navigator.onLine` como evidencia de sincronización.

**Conservación:** descargar JSON antes de ensayos; no subir archivos personales ni documentos reservados a GitHub; no fusionar la rama experimental con `main` por una regresión sintética exitosa.

---

## 7. Pendientes abiertos y puntos a confirmar

- Validación de campo de GPS en ambos sentidos, segundo plano y tramo posterior a Tierras Altas.
- Carteles Aviso/Inicio/Fin y velocidad documentada frente a PK estimado y constatación humana.
- Informe A4 exhaustivo y lectura de trabajos de 24 horas e indicaciones de Transporte.
- Tablas oficiales por temperatura de riel/vía: tramos y vigencia **pendientes**.
- Arquitectura privada futura: titularidad de los datos, responsables, presupuesto, roles, retención, proveedor, política de publicación y distribución.

**Referencias internas:** [incidencia #10](https://github.com/joako2919/auditoria-ferroviaria/issues/10), [PR experimental #13](https://github.com/joako2919/auditoria-ferroviaria/pull/13), `pruebas/auditoria-0830-cierre-integral-experimental.html`, `tests/regresion-0830.cjs`, `bitacora/2026-11-30-modo-excepcional-50-kmh-0831.md`.

---
**Regla final:** arquitectura que preserve evidencia técnica, integridad de auditorías y trazabilidad; el sistema informa, nunca dicta decisiones de circulación ni reemplaza disposiciones oficiales.
