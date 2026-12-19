# Plan SEO: palabras clave de desarrollo web y WordPress

Objetivo: posicionar el sitio público (Next.js, `web/`) para dos grupos de búsquedas:
desarrollo y diseño de páginas web, y mantenimiento y soporte de WordPress.

## Estado antes del cambio (build del 09/12/2026)

En el sitio aparece tal cual **una sola** de las 25 frases: "mantenimiento de páginas web".
Para el resto hay, como mucho, palabras sueltas ("desarrollo web", "Córdoba", "WordPress")
o la frase solo en meta keywords, que Google no usa para posicionar.

### Grupo 1: desarrollo web

| Palabra clave | ¿Está? | Lo más parecido que hay hoy |
|---|---|---|
| desarrollo de paginas web | ❌ | "desarrollo web" en descripciones |
| diseño y desarrollo web | ❌ | — |
| agencia de diseño web | ❌ | — |
| creacion de paginas web | ❌ | — |
| diseño de paginas web | ❌ | "diseño web empresarial" (solo meta keywords) |
| agencia de desarrollo web | ❌ | — |
| empresa de desarrollo web | ❌ | — |
| desarrollo web para empresas | ❌ | — |
| paginas web a medida | ❌ | "software a medida" |
| desarrollo web a medida | ❌ | "Desarrollo web, software a medida…" (separadas) |
| agencia de paginas web | ❌ | — |
| creacion de tienda online | ❌ | "Tiendas Online (E-commerce)" |
| paginas web cordoba | ❌ | — |
| diseño web cordoba | ❌ | "…marketing digital en Córdoba…" (solo meta description) |

### Grupo 2: WordPress

| Palabra clave | ¿Está? | Lo más parecido que hay hoy |
|---|---|---|
| mantenimiento de paginas web | ✅ | Título y H1 de la página de mantenimiento, home y /servicios |
| mantenimiento wordpress | ❌ | "Mantenimiento de Páginas Web WordPress" (separadas) |
| mantenimiento de wordpress | ❌ | Ídem |
| mantenimiento web wordpress | ❌ | Ídem |
| soporte wordpress | ❌ | "Soporte y Mantenimiento de … WordPress" (separadas) |
| soporte tecnico wordpress | ❌ | "Soporte técnico ante caídas o fallos" (sin la palabra WordPress) |
| experto en wordpress | ❌ | — |
| programador wordpress | ❌ | — |
| wordpress hackeado | ❌ | "protección contra amenazas" |
| reparar wordpress | ❌ | "Resolución de errores" |
| mantenimiento sitio web | ❌ | — |

## Regla principal

**Cada palabra clave principal va en una sola página.** Si dos páginas apuntan a la misma
búsqueda, compiten entre sí (canibalización) y Google no sabe cuál mostrar.
Las palabras se agruparon por intención de búsqueda y cada grupo tiene su página.

## Mapa de palabras clave por página

| # | Página | Principal | Secundarias | Estado |
|---|---|---|---|---|
| 1 | Home `/` | diseño web Córdoba | páginas web Córdoba, agencia de diseño web, agencia de desarrollo web, diseño y desarrollo web, desarrollo de páginas web | ✅ |
| 2 | `/servicios/desarrollo-de-sitios-web-corporativos` | desarrollo web para empresas | empresa de desarrollo web, creación de páginas web, diseño de páginas web | ✅ |
| 3 | `/servicios/paginas-web-a-medida` | páginas web a medida | desarrollo web a medida, agencia de páginas web | ✅ nueva |
| 4 | `/servicios/tiendas-online-e-commerce` | creación de tienda online | — | ✅ |
| 5 | `/servicios/soporte-y-mantenimiento-de-paginas-web-wordpress` | mantenimiento WordPress | mantenimiento de WordPress, mantenimiento web WordPress, soporte WordPress, soporte técnico WordPress, mantenimiento de páginas web, mantenimiento sitio web | ✅ |
| 6 | `/servicios/reparar-wordpress-hackeado` | WordPress hackeado | reparar WordPress | ✅ nueva |
| 7 | `/servicios/desarrollo-de-plugins-wordpress` | programador WordPress | experto en WordPress, plugin WordPress a medida, desarrollo de plugins WordPress | ✅ nueva |

**No cambiar los slugs de las páginas existentes:** ya están indexados.

## Cómo quedó implementado (todo en código, nada en la base de datos)

El contenido SEO vive en el sitio público (`web/`) y se combina con lo que devuelve la API, tanto
en el build como en el navegador (así SWR no lo pisa al revalidar).

| Qué | Dónde |
|---|---|
| Título y descripción de la home | `web/src/app/page.jsx` |
| Sección "Agencia de diseño y desarrollo web en Córdoba" | `web/src/components/DisenoWebCordoba.jsx` (en `web/src/views/Inicio.jsx`) |
| Links internos a servicios (home y footer) | `web/src/config/serviciosSeo.js` |
| Textos de los servicios 2, 4 y 5 (reemplazan título, descripción, tags) | `web/src/content/serviciosLocales.data.js` → `SERVICIOS_OVERRIDES` |
| Servicios nuevos 3, 6 y 7 | `web/src/content/serviciosLocales.data.js` → `SERVICIOS_NUEVOS` |
| Notas nuevas del blog | `web/src/content/postsLocales.data.js` → `POSTS_NUEVOS` |
| Sección "¿Y si estás en Córdoba?" de la nota de precios | `web/src/content/postsLocales.data.js` → `POSTS_AGREGADOS` |
| Lógica de combinación con la API | `web/src/content/serviciosLocales.js`, `web/src/content/postsLocales.js` |

Los textos son HTML y se editan directamente en los archivos `*.data.js`.

**Ojo:** en los servicios 2, 4 y 5, el título, la descripción y los tags del código tienen
prioridad sobre lo que se cargue en el admin. Para volver a manejarlos desde el admin, borrar su
entrada en `SERVICIOS_OVERRIDES`.

Las páginas nuevas aparecen en el detalle, en los listados (home, `/servicios`, `/blog`) y en el
sitemap. Usan la imagen de un servicio parecido y, para redes, la imagen por defecto.

**Arreglo en el admin:** al editar un servicio, el slug se recalculaba con el título y cambiar el
título cambiaba la URL. Ahora el slug se respeta al editar y se puede escribir a mano al crear
(`src/components/Servicios/EditServicios.jsx`, `src/views/ServiciosForm.jsx`).

## Pendiente

- [ ] H1 de la home: sale del primer slide del admin ("Hacé que tu negocio aparezca en Google").
  Si se quiere apuntar a "diseño web Córdoba", cambiarlo desde el admin a algo como
  "Diseño web en Córdoba: páginas web que traen clientes". Es una decisión de mensaje comercial.
- [ ] Imágenes propias para los 3 servicios nuevos (`image` en `SERVICIOS_NUEVOS`).
- [ ] En Search Console: enviar `sitemap.xml` y pedir la indexación de las 6 URLs nuevas.
- [ ] Medir la posición de cada palabra clave a las 4 y a las 8 semanas.
- [ ] Opcional: una nota por mes en el blog apuntando a búsquedas largas y linkeando a su servicio.
