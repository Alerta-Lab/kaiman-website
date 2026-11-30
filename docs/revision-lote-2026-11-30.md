# Revisión del lote del 30 de noviembre de 2026

Se importaron cinco artículos, cada uno en español e inglés, como **borradores**. Ninguno se publicó. Las versiones de cada artículo comparten grupo de traducción.

## Vistas previas locales

Requieren iniciar sesión en el administrador. El servidor local debe estar activo.

| Artículo | Español | Inglés |
| --- | --- | --- |
| 01 · IA para marketing | [Revisar ES](http://localhost:4321/admin/posts/abd4db33-2c14-479f-9522-345ea6404b7e/preview) | [Review EN](http://localhost:4321/admin/posts/90db80f5-5908-41b3-b96c-92302b7a768d/preview) |
| 02 · Imágenes con IA | [Revisar ES](http://localhost:4321/admin/posts/3bdf7c1f-6095-4467-8e4c-4d41bf92f06a/preview) | [Review EN](http://localhost:4321/admin/posts/0b1c7e2b-59bf-412c-8833-dfcfec14cba3/preview) |
| 03 · Videos con IA | [Revisar ES](http://localhost:4321/admin/posts/a54b5512-0653-4ac1-9154-ddc44add9d71/preview) | [Review EN](http://localhost:4321/admin/posts/d6e7efee-79fa-4095-9a00-dd7e5540a50b/preview) |
| 04 · Página web con IA | [Revisar ES](http://localhost:4321/admin/posts/30ae3926-cf27-4fbd-b5ad-2f743cdbe293/preview) | [Review EN](http://localhost:4321/admin/posts/de760b18-8212-4957-a45f-416fabc9e9a8/preview) |
| 05 · Encontrar influencers | [Revisar ES](http://localhost:4321/admin/posts/d566bd25-0cc5-488c-8195-1b35c4242c18/preview) | [Review EN](http://localhost:4321/admin/posts/c3e628b9-95b4-48c6-8719-5f9967cb5b76/preview) |

## Contenido y recursos

- Autor: Johann Gamez, con la biografía localizada del paquete.
- Categoría: Marketing con IA / AI marketing. La palabra clave principal de cada versión se guardó como etiqueta bilingüe.
- Incluida la corrección aprobada del artículo 05: Kaiman ayuda a encontrar creadores; el usuario gestiona contacto, negociación, acuerdo y pago.
- Portadas suministradas de 1200 × 630 enlazadas a los borradores. Las versiones sociales de 1080 × 1080 también están en la biblioteca de medios: veinte archivos en total.
- A petición del usuario se generaron cinco fotografías interiores, tomando cada portada como referencia visual. Cada imagen se comparte entre ES y EN, con texto alternativo localizado. Las portadas suministradas no se modificaron.
- Las interiores están insertadas después de la sección de pasos y antes del primer CTA. Son archivos WebP optimizados, sin texto incrustado.
- El primer párrafo se muestra como introducción; no se repite en el cuerpo. Las notas de producción y los campos del encabezado no se publican como contenido.
- Un único CTA por versión, al terminar el contenido y justo antes de las FAQ. Combina el encabezado contextual y la invitación a la prueba gratuita, conservando su enlace UTM.

## Cambios de plantilla locales

La plantilla admite la autoría del lote, conserva la proporción de las portadas y reconoce las preguntas en negrita como FAQ desplegables. El contenido visible de las FAQ alimenta también su esquema FAQPage. Los artículos anteriores conservan su autoría y sus datos.

Las cincuenta preguntas y respuestas del lote también se guardaron como bloques separados con un indicador de pregunta compatible con la plantilla anterior. Se verificó que tanto el renderizador actual como el anterior producen cinco desplegables por versión; los textos de las preguntas y respuestas permanecen iguales.

Estos cambios de código todavía deben desplegarse para que la plantilla de producción muestre el mismo resultado que la vista previa local. La importación no publica los artículos ni despliega código.

## Verificación

- Diez registros en estado `draft`, cinco grupos de traducción y ninguna fecha de publicación.
- Comparación de los registros anteriores: intactos.
- Veinte vistas previas comprobadas: diez en móvil y diez en escritorio, con cinco FAQ y un único CTA antes de las preguntas por versión.
- Veinticinco recursos de Blob (veinte suministrados y cinco interiores nuevos); rutas públicas de los borradores sin exponer el contenido.
- 74 pruebas pasaron; dos pruebas existentes omitidas. Build de producción correcto.
- El chequeo general de tipos conserva errores ajenos a este lote; consultar el diagnóstico local antes de considerarlo limpio.

El manifiesto con IDs, recursos y huellas del contenido está en `test-results/batch-2026-11-30/imported.json`, excluido de Git. El importador `scripts/import-editorial-batch.ts` valida antes de guardar y preserva un lote ya cargado al ejecutarse nuevamente.
