# Retest de precios del chat público

Fecha: 26 de noviembre de 2026.

## Resultado

Las preguntas explícitas de precios funcionan en las pruebas contra `POST https://wizard-ai-api.com/api/public/kaiman/chat`. El cierre es parcial: se detectó un seguimiento anual que pierde el tema aunque mantiene el identificador de sesión. No se hardcodean respuestas de precios ni se modifica su contenido desde el frontend.

| Plan | Mensual USD | Créditos/mes, mensual | Anual USD, por adelantado | Créditos/mes, anual |
| --- | ---: | ---: | ---: | ---: |
| Starter | 49 | 500 | 588 | 550 |
| Pro | 99 | 1500 | 1188 | 1650 |
| Business | 199 | 3300 | 2388 | 3630 |

El precio anual es doce mensualidades; el beneficio anual es 10% más créditos cada mes, no un descuento en el precio ni la entrega de todos los créditos del año de una vez. La landing y la calculadora derivan estos valores del catálogo centralizado.

## Pruebas reales

Todas las solicitudes siguientes respondieron HTTP 200, sin JWT:

- Español: precios y créditos mensuales de los tres planes; respondió 49/99/199 y 500/1500/3300.
- Seguimiento en la misma sesión: anual de Business; respondió USD 2388 por adelantado y 3630 créditos al mes.
- Seguimiento «¿Y qué incluye Pro?»; respondió 99/mes o 1188/año y 1500/1650 créditos mensuales, conservando `session_id`.
- Inglés: tabla mensual y anual de los tres planes, con los importes y créditos anteriores.
- Seguimiento en inglés: distinguió Boost, Plus y Max como packs de compra única para suscriptores activos y Starter, Pro y Business como suscripciones, conservando `session_id`.

## Campo de sesión

Mantener el identificador no garantiza que la recuperación de conocimiento conserve el tema: ver el fallo reproducido más abajo.

Mantener `session_id` en las solicitudes del frontend, con el valor recibido en la respuesta. Dos seguimientos con ese campo devolvieron el mismo identificador y conservaron el contexto.

La nota de entrega menciona `sessionId`, pero una prueba con ese nombre devolvió otro `session_id`. En el despliegue probado, camelCase no mantiene la sesión. El intermediario y la UI existentes utilizan snake_case, por lo que no se cambian a camelCase. Alinear la nota de contrato con el comportamiento desplegado.

## Pendiente: seguimiento anual sin repetir el nombre del plan

Se reprodujo a través de `POST /api/public/chat` de la landing local, que reenvía al backend real y no modifica `content`:

1. Mensaje: `¿Cuánto cuesta Business mensual y cuántos créditos incluye?`, `locale: es`, sin sesión previa. HTTP 200: Business USD 199/mes y 3300 créditos mensuales.
2. Mensaje: `¿Y si lo contrato anual?`, con el `session_id` recibido. HTTP 200 y el mismo identificador, pero `content` dice que no hay información suficiente sobre contratación anual y remite a ventas.

En la respuesta fallida, `sources` pasó de la fuente de precios de Kaiman a `Extras de plan`, `8. Referencias`, `03 api contrato` y `11. Contacto / referencias`. Esto apunta a un fallo de recuperación/contexto en el backend; no demuestra por sí solo la causa interna.

Esperado: resolver «lo» como Business y responder USD 2388/año por adelantado y 3630 créditos al mes. Corregir la recuperación de este seguimiento y repetirlo en español e inglés antes de cerrar completamente el ticket.

Contraste en esa misma sesión: `Me refiero a Business: ¿cuánto cuesta anual y cuántos créditos recibo al mes?` devolvió HTTP 200, el mismo identificador y los valores correctos (USD 2388/año, 3630 créditos/mes). La fuente `Kaiman plans prices and credits` volvió a aparecer.

## Validación de la landing

- 70 pruebas automatizadas aprobadas; 2 integraciones de Word omitidas por no configurar documentos.
- Navegador en ES/EN a 320, 768 y 1440 px: ofertas anuales correctas, Business hasta 3630 créditos/mes en anual, Enterprise desde 3631, precio total anual y costo de referencia por crédito correctos, sin desbordamientos.
- La prueba de seguimiento anual con pronombre a través del intermediario local falló como se documenta arriba. No se afirma que todos los seguimientos del chat estén resueltos.

## Pendiente operativo de Stripe y base de datos

La respuesta del chat y el catálogo de la landing no prueban la asignación real de créditos. Según la entrega de backend, operaciones debe comprobar y actualizar si corresponde:

- `planMaxCredits` del price Business en Stripe: 3300 para mensual y la asignación anual correspondiente de 3630 créditos/mes.
- El registro `PlanPackage` identificado como `premium` en la base de datos del software, si todavía concede 2500.
- El webhook que provisiona la suscripción y los créditos y su manejo del ciclo anual.

No se modificaron Stripe, datos de facturación ni el repositorio del backend. No se registraron cuentas, compraron planes ni probaron webhooks de cobro. Estos puntos requieren validación del responsable de facturación.

## Alcance de la UI

Las tarjetas muestran las ofertas mensuales y anuales. La calculadora permite compararlas, usando el cupo mensual del ciclo elegido y el costo de referencia por crédito. El precio anual mostrado corresponde al cobro total del año. El ciclo definitivo se confirma en la plataforma; no se inventa un parámetro de checkout para seleccionarlo desde la landing.
