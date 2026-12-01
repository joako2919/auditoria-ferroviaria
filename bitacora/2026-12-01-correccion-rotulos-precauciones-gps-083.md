# 01/12/2026 — Terminología de precauciones y ubicación del modo 50 km/h (0.8.3)

## Pedido del auditor
- Informar ubicación del botón de activación del régimen excepcional de 50 km/h por temperatura de vía, activado exclusivamente por disposición de Transporte.
- Reemplazar la leyenda ambigua «PDF provisorio» por «Precaución provisoria de velocidad» en el gráfico GPS ampliado, y mejorar presentación del gráfico reducido.

## Ubicación del control
**GPS → «Modo excepcional · techo general 50 km/h»**, debajo del indicador de estado del seguimiento GPS. Campo «Referencia de la disposición / comunicación de Transporte» y botón **«Activar modo excepcional 50 km/h»**. Requiere una auditoría en curso, mínimo cinco caracteres de referencia y confirmación humana. Para desactivar: referencia de levantamiento/nueva instrucción y botón de finalizar. No se activa por temperatura automáticamente ni cambia PK sin documentación.

## Cambios
- Leyenda gráfica marrón: «Precaución provisoria de velocidad» en ampliado; «Precaución provisoria de velocidad» en versión compacta.
- Diferenciación visual de marrón documental frente a naranja de «50 km/h (orden)» en el pie del gráfico compacto; ampliado desplaza referencia naranja para no solaparla con la leyenda más larga.
- Pie informativo y título de techo por PK actualizados; eje/alto del SVG pequeño ajustados para caber rótulos.
- Ninguna modificación de datos, H21, precauciones de boletín, trazado de los 50 km/h, modo GPS ni 0.8.0 estable.

## Regresión
- Commit experimental con cambio `9ea746cac393bc42ededaddd5e8129447435c8c6`, corrección de pruebas que buscaban texto anterior `6611163d463a8a7157f0c74a2d74c77c8582c73c`.
- GitHub Actions `46648353652`, job `142645524859`, **102/102 aprobadas, 0 fallidas**. El intento previo 46648075533 falló solamente en dos aserciones textuales que conservaban el rótulo anterior; se corrigieron y repitió la regresión.
- HTML experimental publicado en main/pruebas en commit `892cc2eeb42f361de347a8d2640ccc7470e7d68e`, blob `569ddcfe54c3d6b01aa8f011d07d677e02a65061`.
- Pendiente: comprobar en Android que la leyenda se lee completa y el botón GPS es accesible al iniciar la auditoría. Tramos de 50 km/h por PK pendientes de la tabla oficial.

Respaldo JSON privado en celular; no publicar datos personales ni boletines restringidos.