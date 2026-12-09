// Build: genera las imágenes para compartir (Open Graph) de servicios,
// posts y proyectos del portafolio.
//
// Por qué: las imágenes de la API son WebP y WhatsApp (sobre todo en iPhone)
// no siempre muestra la vista previa con WebP. Acá se descargan y se
// convierten a JPG 1200x630 (el formato que esperan WhatsApp, Facebook,
// LinkedIn y X) en public/og/<tipo>/<id>.jpg. lib/seo.js usa ese archivo si
// existe y, si no, cae a public/og/default.jpg.
//
// Lo ejecuta next.config.mjs al empezar `next build` (Cloudflare corre
// `npx next build` directo, sin los scripts pre/post de npm). También se
// puede correr a mano: node scripts/build-og-images.mjs
//
// Nunca rompe el build: si la API o una imagen fallan, esa página usa la
// imagen por defecto.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// Variables de entorno de .env* (Next las carga recién en `next build`)
for (const file of [".env.production.local", ".env.local", ".env.production", ".env"]) {
  const p = path.join(root, file);
  if (!fs.existsSync(p)) continue;
  for (const line of fs.readFileSync(p, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const API = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");
const OUT = path.join(root, "public/og");
const W = 1200;
const H = 630;

const abs = (p) => (!p ? null : /^https?:\/\//.test(p) ? p : `${API}/${String(p).replace(/^\/+/, "")}`);
const list = (j) => (Array.isArray(j?.data) ? j.data : Array.isArray(j) ? j : []);

const HEADERS = { "User-Agent": "Mozilla/5.0 (compatible; proyectoswebsite-build)" };

// Reintenta: el hosting de la API a veces rechaza (403/429/5xx) al servidor de build
async function fetchRetry(url, init = {}, tries = 4) {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, { ...init, headers: { ...HEADERS, ...init.headers } });
      if (res.ok) return res;
      throw new Error(`HTTP ${res.status}`);
    } catch (err) {
      if (i >= tries) throw err;
      await new Promise((r) => setTimeout(r, 1000 * 2 ** i));
    }
  }
}

async function getJson(p) {
  try {
    const res = await fetchRetry(`${API}${p}`, { headers: { Accept: "application/json" } });
    return await res.json();
  } catch (err) {
    console.warn(`[og] ${p} falló: ${err.message}`);
    return null;
  }
}

export async function buildOgImages() {
  let sharp;
  try {
    sharp = (await import("sharp")).default;
  } catch {
    console.warn("[og] sharp no disponible: se usará solo la imagen por defecto");
    return;
  }
  if (!API) {
    console.warn("[og] falta NEXT_PUBLIC_API_URL: se usará solo la imagen por defecto");
    return;
  }

  const [servicios, posts, portafolios] = await Promise.all([
    getJson("/api/servicios?sort=position&dir=asc&per_page=1000").then(list),
    getJson("/api/posts").then(list),
    getJson("/api/portafolios").then(list),
  ]);

  const jobs = [
    ...servicios.filter((s) => s.slug).map((s) => ["servicios", s.slug, s.image ?? s.mainImage]),
    ...posts.filter((p) => p.slug).map((p) => ["blog", p.slug, p.imagen]),
    ...portafolios.map((p) => ["portafolio", String(p.id), p.imagen]),
  ].filter(([, , img]) => img);

  // Se regenera todo en cada build: así no quedan imágenes viejas
  for (const dir of ["servicios", "blog", "portafolio"]) {
    fs.rmSync(path.join(OUT, dir), { recursive: true, force: true });
    fs.mkdirSync(path.join(OUT, dir), { recursive: true });
  }

  // De a 4 descargas a la vez, para no disparar la protección del hosting
  let ok = 0;
  const queue = [...jobs];
  const worker = async () => {
    for (let job; (job = queue.shift()); ) {
      const [dir, id, img] = job;
      try {
        const res = await fetchRetry(abs(img));
        const input = Buffer.from(await res.arrayBuffer());
        await sharp(input)
          .flatten({ background: "#ffffff" }) // JPG no tiene transparencia
          .resize(W, H, { fit: "cover", position: "attention" })
          .jpeg({ quality: 82, mozjpeg: true })
          .toFile(path.join(OUT, dir, `${id}.jpg`));
        ok++;
      } catch (err) {
        console.warn(`[og] ${dir}/${id}: ${err.message} (se usa la imagen por defecto)`);
      }
    }
  };
  await Promise.all(Array.from({ length: 4 }, worker));
  console.log(`[og] ${ok}/${jobs.length} imágenes Open Graph generadas en public/og`);
}

// Ejecución directa: node scripts/build-og-images.mjs
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await buildOgImages();
}
