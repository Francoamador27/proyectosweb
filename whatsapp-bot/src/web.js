// ============================================================
//  MINI PÁGINA WEB DEL BOT
//
//  Sirve para hostings sin terminal (como Hostinger): entrás a la
//  dirección del sitio, ponés la clave (WEB_CLAVE) y ves:
//   - si el bot está conectado y con qué número,
//   - el QR para vincular WhatsApp, cuando hace falta.
//  También hace que el hosting vea un sitio que responde (adiós 503).
//
//  OJO: quien vea el QR puede vincular tu WhatsApp. Por eso, sin
//  WEB_CLAVE la página no muestra nada.
// ============================================================
import { createServer } from 'node:http';
import { timingSafeEqual } from 'node:crypto';
import QRCode from 'qrcode';
import { config } from './config.js';
import { estado } from './whatsapp/estado.js';

const TEXTOS = {
  iniciando: 'Iniciando…',
  'esperando-qr': 'Esperando que escanees el QR',
  conectado: 'Conectado ✅',
  reconectando: 'Reconectando…',
};

/** Compara la clave sin dar pistas por el tiempo que tarda. */
function claveCorrecta(req) {
  const [tipo, datos] = (req.headers.authorization ?? '').split(' ');
  if (tipo !== 'Basic' || !datos) return false;
  // Basic = "usuario:clave" en base64. El usuario da igual, vale la clave.
  const clave = Buffer.from(datos, 'base64').toString().split(':').slice(1).join(':');
  const a = Buffer.from(clave);
  const b = Buffer.from(config.webClave);
  return a.length === b.length && timingSafeEqual(a, b);
}

const escapar = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

async function pagina() {
  const qr = estado.qr ? await QRCode.toString(estado.qr, { type: 'svg', margin: 2 }) : '';
  const minutos = Math.round((Date.now() - estado.desde) / 60_000);
  return `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="refresh" content="5">
<meta name="robots" content="noindex">
<title>Bot de WhatsApp · Grupo Bits</title>
<style>
  body{font-family:system-ui,sans-serif;background:#f3f1ec;color:#12131a;display:grid;place-items:center;min-height:100vh;margin:0}
  main{background:#fff;border-radius:20px;padding:32px;max-width:380px;width:calc(100% - 32px);box-shadow:0 20px 50px -25px rgba(0,0,0,.3);text-align:center}
  h1{font-size:20px;margin:0 0 8px} p{color:#5e6272;margin:6px 0} .qr svg{width:100%;max-width:300px;margin:16px auto 0;display:block}
  .estado{font-size:18px;font-weight:700;color:#12131a}
</style></head><body><main>
  <h1>Bot de WhatsApp</h1>
  <p class="estado">${TEXTOS[estado.conexion] ?? escapar(estado.conexion)}</p>
  ${estado.numero ? `<p>Número: ${escapar(estado.numero)}</p>` : ''}
  <p>Hace ${minutos} min</p>
  ${qr ? `<div class="qr">${qr}</div><p>WhatsApp → Dispositivos vinculados → Vincular un dispositivo</p>` : ''}
  <p><small>La página se actualiza sola cada 5 segundos.</small></p>
</main></body></html>`;
}

export function iniciarWeb() {
  const servidor = createServer(async (req, res) => {
    // Para que el hosting sepa que la app está viva (sin clave, sin datos)
    if (req.url === '/salud') {
      res.writeHead(200, { 'Content-Type': 'text/plain' }).end('ok');
      return;
    }

    if (!config.webClave) {
      res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' })
        .end('Bot funcionando. Para ver el estado y el QR, configurá la variable WEB_CLAVE.');
      return;
    }

    if (!claveCorrecta(req)) {
      res.writeHead(401, { 'WWW-Authenticate': 'Basic realm="Bot", charset="UTF-8"' }).end('Clave incorrecta');
      return;
    }

    try {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }).end(await pagina());
    } catch (err) {
      console.error('Error armando la página:', err);
      res.writeHead(500).end('Error');
    }
  });

  servidor.listen(config.webPuerto, () => console.log(`🌐 Página del bot en el puerto ${config.webPuerto}`));
}
