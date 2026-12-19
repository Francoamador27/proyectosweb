// Combina las notas del blog de la API con las definidas en código
// (postsLocales.data.js). Se usa igual en el build y en el navegador.
import { POSTS_AGREGADOS, POSTS_NUEVOS } from "./postsLocales.data";

const NUEVOS_POR_SLUG = Object.fromEntries(POSTS_NUEVOS.map((p) => [p.slug, p]));

export const SLUGS_POSTS_NUEVOS = POSTS_NUEVOS.map((p) => p.slug);
export const esPostNuevo = (slug) => Boolean(NUEVOS_POR_SLUG[slug]);

/** Una nota (objeto crudo de la API, o null) con el contenido de código aplicado. */
export function postConLocal(slug, raw) {
  if (NUEVOS_POR_SLUG[slug]) return NUEVOS_POR_SLUG[slug];
  if (!raw) return raw;
  const extra = POSTS_AGREGADOS[raw.slug ?? slug];
  return extra && !raw.contenido?.includes(extra) ? { ...raw, contenido: `${raw.contenido ?? ""}${extra}` } : raw;
}

/**
 * Listado de notas: primero las nuevas del código y después las de la API en el
 * orden que vienen (el admin permite ordenarlas).
 */
export function listaConPostsLocales(list) {
  const api = (Array.isArray(list) ? list : []).map((p) => postConLocal(p.slug, p));
  const nuevos = POSTS_NUEVOS.filter((n) => !api.some((p) => p.slug === n.slug));
  return [...nuevos, ...api];
}
