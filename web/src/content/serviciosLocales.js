// Combina los servicios de la API con el contenido SEO definido en código
// (serviciosLocales.data.js). Se usa igual en el build y en el navegador, así
// el HTML estático y lo que muestra SWR después coinciden.
import { SERVICIOS_NUEVOS, SERVICIOS_OVERRIDES } from "./serviciosLocales.data";

const NUEVOS_POR_SLUG = Object.fromEntries(SERVICIOS_NUEVOS.map((s) => [s.slug, s]));

export const SLUGS_SERVICIOS_NUEVOS = SERVICIOS_NUEVOS.map((s) => s.slug);
export const esServicioNuevo = (slug) => Boolean(NUEVOS_POR_SLUG[slug]);

/** Un servicio (objeto crudo de la API, o null) con el contenido de código aplicado. */
export function servicioConLocal(slug, raw) {
  const nuevo = NUEVOS_POR_SLUG[slug];
  if (nuevo) return { ...nuevo, mainImage: nuevo.image };
  if (!raw) return raw;
  const override = SERVICIOS_OVERRIDES[raw.slug ?? slug];
  return override ? { ...raw, ...override } : raw;
}

/**
 * Listado de servicios de la API con overrides aplicados y los servicios nuevos
 * insertados (respetando el filtro de categoría y búsqueda si los hay).
 */
export function listaConServiciosLocales(list, { category, q } = {}) {
  const out = (Array.isArray(list) ? list : []).map((s) => servicioConLocal(s.slug, s));
  const texto = (q || "").trim().toLowerCase();
  for (const nuevo of SERVICIOS_NUEVOS) {
    if (out.some((s) => s.slug === nuevo.slug)) continue;
    if (category && category !== "all" && String(category) !== String(nuevo.category)) continue;
    if (texto && !`${nuevo.title} ${nuevo.description}`.toLowerCase().includes(texto)) continue;
    const item = servicioConLocal(nuevo.slug);
    const i = out.findIndex((s) => s.slug === nuevo.despuesDe);
    if (i >= 0) out.splice(i + 1, 0, item);
    else out.push(item);
  }
  return out;
}
