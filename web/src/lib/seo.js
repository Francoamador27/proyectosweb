// Metadatos SEO y Open Graph de todas las páginas (se ejecuta solo en el build).
//
// Ojo: en Next, si una página define `openGraph`, REEMPLAZA por completo el
// del layout (no se combinan). Por eso cada página arma el bloque completo
// con pageMetadata(): título, descripción, url, imagen, site_name, locale y
// type. Sin esto WhatsApp muestra la vista previa incompleta.
import fs from "node:fs";
import path from "node:path";

export const SITE_NAME = "Grupo Bits";
export const DEFAULT_DESCRIPTION =
  "Desarrollo web, software a medida y marketing digital en Córdoba para negocios de toda Argentina. Transformamos tu negocio con tecnología.";

const OG_DIR = path.join(process.cwd(), "public", "og");
const DEFAULT_IMAGE = {
  url: "/og/default.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: `${SITE_NAME} — Desarrollo web, software a medida y marketing digital`,
};

/**
 * Imagen para compartir de un servicio/post/proyecto: el JPG que generó
 * scripts/build-og-images.mjs, o la imagen por defecto si no existe.
 */
export function ogImage(kind, id, alt) {
  // og/<tipo>/ lo regenera el script en cada build (contenido de la API);
  // og/local/<tipo>/ son imágenes fijas del contenido definido en código (src/content).
  for (const dir of [kind, `local/${kind}`]) {
    if (kind && id != null && fs.existsSync(path.join(OG_DIR, dir, `${id}.jpg`))) {
      return { url: `/og/${dir}/${id}.jpg`, width: 1200, height: 630, type: "image/jpeg", alt: alt || SITE_NAME };
    }
  }
  return DEFAULT_IMAGE;
}

/** Texto plano para descripciones: sin HTML, con puntuación entre bloques y cortado en una palabra. */
export function plainText(html = "", max = 160) {
  const text = String(html ?? "")
    .replace(/<\/(p|h[1-6]|li|div|blockquote)>|<br\s*\/?>/gi, "\n")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .split("\n")
    .map((l) => l.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .map((l) => (/[.!?:;…]$/.test(l) ? l : `${l}.`))
    .join(" ");
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ") > 60 ? cut.lastIndexOf(" ") : cut.length).replace(/[\s.,;:–-]+$/, "")}…`;
}

/**
 * Metadata completa de una página.
 * @param {object} o
 * @param {string} o.title        Título (se le agrega " | Grupo Bits" por el template del layout)
 * @param {boolean} [o.absolute]  Usar el título tal cual, sin el template
 * @param {string} o.description
 * @param {string} o.path         Ruta canónica, ej. "/servicios"
 * @param {object} [o.image]      Resultado de ogImage()
 * @param {string} [o.ogTitle]    Título para redes si difiere del <title>
 * @param {string} [o.ogDescription]
 * @param {"website"|"article"} [o.type]
 * @param {object} [o.article]    publishedTime, modifiedTime, section, authors
 * @param {string[]} [o.keywords]
 * @param {boolean} [o.noindex]
 */
export function pageMetadata({
  title,
  absolute = false,
  description = DEFAULT_DESCRIPTION,
  path: url,
  image = DEFAULT_IMAGE,
  ogTitle,
  ogDescription,
  type = "website",
  article,
  keywords,
  noindex = false,
}) {
  const fullTitle = !title ? `${SITE_NAME} | Soluciones Tecnológicas` : absolute ? title : `${title} | ${SITE_NAME}`;
  const socialTitle = ogTitle || fullTitle;
  const socialDescription = ogDescription || description;
  // Las claves ausentes se omiten (no `undefined`): en Next una clave con
  // undefined anula lo que define el layout (ej. el título por defecto).
  return {
    ...(title && { title: absolute ? { absolute: title } : title }),
    description,
    ...(keywords && { keywords }),
    alternates: { canonical: url },
    ...(noindex && { robots: { index: false, follow: true } }),
    openGraph: {
      type,
      locale: "es_AR",
      siteName: SITE_NAME,
      url,
      title: socialTitle,
      description: socialDescription,
      images: [image],
      ...(type === "article" ? article : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: [image.url],
    },
  };
}
