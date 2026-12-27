# Resultado de actualización de créditos de Kaiman

Tarifas suministradas para la versión de app.kaimanstudio.ai del 27 de diciembre de 2026.

## Planes

| Plan | Precio mensual USD | Créditos mensuales | Precio anual USD | Créditos por mes con pago anual |
| --- | ---: | ---: | ---: | ---: |
| Starter | 49 | 4,900 | 588 | 5,390 |
| Pro | 99 | 9,900 | 1,188 | 10,890 |
| Business | 199 | 19,900 | 2,388 | 21,890 |

El anual conserva el precio mensual multiplicado por 12 y añade 10% de créditos cada mes. No se modificaron usuarios, marcas, almacenamiento ni enlaces de registro. La prueba gratis conserva 14 días y 300 créditos; no se añadió un plan gratis.

## Packs

| Pack | Precio USD | Créditos |
| --- | ---: | ---: |
| XS | 19.99 | 1,500 |
| S | 49.99 | 4,000 |
| M | 89.99 | 7,500 |
| L | 169.99 | 15,000 |
| XL | 399.99 | 38,000 |

## Calculadora y textos

- Imagen: 16 créditos.
- Video de 5 segundos: 252 créditos.
- Guion: aproximadamente 16 créditos.
- Minuto de audio: aproximadamente 22 créditos.
- Se retiraron presentaciones y sitios web de la calculadora, incluidos controles, estados, límites, iconos y textos correspondientes.
- El escenario inicial de 10 imágenes, 10 videos, 5 guiones y 20 minutos de audio da **3,200 créditos y recomienda Starter**.
- Se actualizaron la introducción, la duración de los clips y la FAQ de créditos en español e inglés. La FAQ visible y su schema también se actualizaron en `wireframe.ts`.
- El documento `docs/kaiman-credit-prices-2026-11-03.md` se conserva y quedó identificado como histórico, ya no vigente.

## Validación local

- Pruebas: **90 aprobadas y 2 omitidas existentes**. Incluyen los límites mensuales y anuales de recomendación solicitados, precios, recursos y packs.
- Navegador: español e inglés a 390 y 1440 píxeles; se verificaron cuatro controles, estimación inicial, cambio de ciclo, recomendaciones, FAQ visible y schema, enlaces y prueba gratis. Sin desbordamiento horizontal en las vistas comprobadas.
- Búsqueda en `src`: no quedaron los valores anteriores usados como créditos de planes. El valor 1,500 permanece correctamente en el pack XS y su prueba.
- `git diff --check`: sin errores de espacios.
- `astro check`: **282 errores antes y después**, sin diferencias en el conteo por archivo y código de diagnóstico. Esos errores preexistentes siguen pendientes; el check no pasa.
- Build: se intentó, pero **no finalizó**. El empaquetado de `@astrojs/vercel` falló en Windows con `EPERM` al crear el enlace simbólico de React en `.vercel/output/functions/_render.func/node_modules/react`. Debe confirmarse el resultado del build en Vercel.

## Hallazgos informativos, sin cambios adicionales

### Promesas de presentaciones y sitios web

Siguen presentes fuera de la calculadora y requieren una decisión de contenido:

- `src/i18n/locales/es/wireframe.ts` y `src/i18n/locales/en/wireframe.ts`: hero, formatos, herramientas y comparativa, incluyendo “Presentaciones (Gamma)” y “Sitios web”.
- `src/i18n/locales/es/landing.ts` y `src/i18n/locales/en/landing.ts`: metadatos y hero con menciones a sitios web.
- `src/i18n/about.ts`: descripción de funcionalidades que incluye sitios web.
- `public/llms.txt`: descripción que incluye presentaciones y sitios web.

### Chat público

Se envió la pregunta **“¿cuántos créditos incluye Business?”**, con locale `es`:

- `https://www.kaimanstudio.ai/api/public/chat`: HTTP **502**, `upstream_unavailable`.
- `https://wizard-ai-api.com/api/public/kaiman/chat`: HTTP **503**.

No se pudo verificar si aún responde 3,300 créditos. No se modificó el backend del chat ni se añadieron precios fijos en el frontend.

## Publicación

El usuario autorizó posteriormente crear el commit y hacer push. Este informe describe las comprobaciones locales; no confirma que el despliegue remoto haya finalizado ni que su build haya pasado.
