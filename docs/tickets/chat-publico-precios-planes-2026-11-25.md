# El chat público no informa los precios de los planes

Fecha de verificación: 25 de noviembre de 2026.

**Estado: corrección parcial**, verificado el 26 de noviembre de 2026. Las preguntas explícitas devuelven mensualidades, anualidades y créditos correctos. Sigue fallando el seguimiento «¿Y si lo contrato anual?» tras consultar Business mensual: conserva `session_id`, pero responde que no dispone de información. Ver [retest, reproducción y pendiente operativo de facturación](../chat-publico-precios-retest-2026-11-26.md). El diagnóstico siguiente se conserva como evidencia del fallo original.

## Problema

Al preguntar por los planes y precios de Kaiman, el chat menciona Starter, Pro y Business, pero responde que no dispone de los importes y remite a facturación o ventas.

## Reproducción

Endpoint: `POST https://wizard-ai-api.com/api/public/kaiman/chat`.

Preguntas probadas en sesiones nuevas, sin JWT:

- «¿Cuáles son los planes y precios mensuales de Kaiman?»
- «What are Kaiman plans and monthly prices?»

Ejemplo de solicitud:

```json
{
  "message": "¿Cuáles son los planes y precios mensuales de Kaiman?",
  "locale": "es"
}
```

Ambas solicitudes devolvieron **HTTP 200**, pero sin precios. La respuesta directa del backend ya presenta el problema; no se origina en la visualización del frontend.

Fragmento de la respuesta observada en español:

> No tengo los precios vigentes ni los cupos exactos de créditos, almacenamiento o usuarios; dependen del catálogo actual.

## Resultado esperado

El catálogo publicado por la landing y centralizado en `src/lib/plans.ts` contiene estos precios. Confirmarlos contra el catálogo vigente de facturación antes de incorporarlos al conocimiento del chat.

| Plan | Código interno | Precio mensual |
| --- | --- | ---: |
| Starter | `start` | USD 49 |
| Pro | `pro` | USD 99 |
| Business | `scale` | USD 199 |

El chat debe indicar moneda y periodicidad y utilizar los nombres comerciales al responder. Los códigos internos existentes no requieren renombrarse.

## Hallazgo técnico

La fuente local del backend `AI-Software/knowledge/kaiman-plans-credits.md` contiene los nombres de los planes, pero no sus importes. Remite los cupos a metadatos de Stripe e indica que no se inventen precios ausentes. Esto coincide con las respuestas observadas.

## Acción solicitada al PM y backend

1. Confirmar los importes y las inclusiones de cada plan contra el catálogo vigente de facturación.
2. Incorporar los datos confirmados a la fuente de conocimiento del chat público.
3. Actualizar o reconstruir el índice según el proceso del backend y desplegar.
4. Repetir las pruebas en español e inglés y verificar los seguimientos con el mismo `session_id`.

La corrección corresponde al conocimiento y la respuesta del servicio. No se propone sustituir desde el frontend el texto que devuelve el backend ni cambiar el contrato público de la API.

## Criterios de cierre

- Responde los precios correctos de Starter, Pro y Business en español e inglés, con moneda y periodicidad explícitas.
- Conserva el contexto al preguntar después «¿Y qué incluye Pro?» con el mismo `session_id` y devuelve las inclusiones confirmadas del catálogo.
- Distingue las suscripciones mensuales de los packs adicionales de créditos.
- No remite a facturación o ventas como sustituto de los precios públicos disponibles.

## Alcance

Este archivo se prepara en el repositorio de la landing para enviarlo al PM. No se ha modificado el repositorio del backend ni se ha creado un issue externo.
