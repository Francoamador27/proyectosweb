// Genera public/og/default.jpg: la imagen que se ve al compartir el sitio
// (WhatsApp, Facebook, LinkedIn, X) en las páginas sin imagen propia.
// Se ejecuta a mano cuando cambia la marca y el resultado se commitea:
//   node scripts/make-default-og.mjs
import path from "node:path";
import { fileURLToPath } from "node:url";
import fs from "node:fs";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const W = 1200;
const H = 630;

const logo = await sharp(path.join(root, "public/img/logo/logo_azul.png"))
  .resize({ height: 400 })
  .toBuffer();

const font = "Poppins, 'Segoe UI', Arial, sans-serif";
const text = `
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="${H - 18}" width="${W}" height="18" fill="#15803d"/>
  <text x="520" y="250" font-family="${font}" font-size="84" font-weight="700" fill="#1d2420">Grupo Bits</text>
  <text x="522" y="318" font-family="${font}" font-size="34" font-weight="500" fill="#4a544f">Desarrollo web, software a medida</text>
  <text x="522" y="362" font-family="${font}" font-size="34" font-weight="500" fill="#4a544f">y marketing digital</text>
  <text x="522" y="450" font-family="${font}" font-size="30" font-weight="600" fill="#15803d">proyectoswebsite.com</text>
</svg>`;

fs.mkdirSync(path.join(root, "public/og"), { recursive: true });
await sharp({ create: { width: W, height: H, channels: 3, background: "#faf7f2" } })
  .composite([
    { input: logo, left: 40, top: Math.round((H - 18 - 400) / 2) },
    { input: Buffer.from(text), left: 0, top: 0 },
  ])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(path.join(root, "public/og/default.jpg"));

console.log("[og] public/og/default.jpg generado");
