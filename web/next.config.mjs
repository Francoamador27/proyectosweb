import path from "node:path";
import { fileURLToPath } from "node:url";
import { PHASE_PRODUCTION_BUILD } from "next/constants.js";

const root = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // El repo raíz tiene su propio package-lock (app Vite): fijamos la raíz de este proyecto
  turbopack: { root },
  // Exportación estática: genera HTML en /out para Cloudflare Pages
  output: "export",
  // Sin servidor no hay optimizador de imágenes de Next
  images: { unoptimized: true },
  trailingSlash: false,
  reactStrictMode: true,
  // CSS incrustado en el HTML: elimina la petición de CSS que bloquea el render (LCP/FCP)
  experimental: { inlineCss: true },
};

// Imágenes Open Graph (JPG) de servicios, posts y portafolio: se generan al
// empezar `next build` porque Cloudflare corre `npx next build` directo y no
// ejecuta el "prebuild" de npm. La variable evita repetirlo en los workers.
export default async function config(phase) {
  if (phase === PHASE_PRODUCTION_BUILD && !process.env.__OG_IMAGES_DONE) {
    process.env.__OG_IMAGES_DONE = "1";
    const { buildOgImages } = await import("./scripts/build-og-images.mjs");
    await buildOgImages();
  }
  return nextConfig;
}
