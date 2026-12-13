// ============================================================
//  CONSULTAS (leads) que llegan por el bot:
//  se guardan en data/consultas.json y se le avisa al admin.
// ============================================================
import { readFile, writeFile } from 'node:fs/promises';
import { config } from '../config.js';
import { jidToNumber } from '../utils/message.js';
import { sendText } from './sender.js';
import { numeroAvisos } from '../whatsapp/yo.js';

const ARCHIVO = new URL('../../data/consultas.json', import.meta.url);

export async function guardarConsulta(datos, ctx) {
  const numero = jidToNumber(ctx.msg.key.remoteJidAlt || ctx.msg.key.remoteJid);
  const consulta = { fecha: new Date().toISOString(), numero, ...datos };

  let consultas = [];
  try {
    consultas = JSON.parse(await readFile(ARCHIVO, 'utf8'));
  } catch {
    // todavía no existe el archivo
  }
  consultas.push(consulta);
  await writeFile(ARCHIVO, JSON.stringify(consultas, null, 2));
  console.log('📥 Nueva consulta:', consulta);

  await avisarAlAdmin(ctx.sock, consulta);
}

async function avisarAlAdmin(sock, c) {
  const destino = numeroAvisos(); // tu chat "Mensaje para mí", o ADMIN_NUMBER si lo completaste
  if (!destino) return;
  const texto =
    `⏳ *Cliente esperando que lo atiendas*\n\n` +
    `👤 ${c.cliente || c.nombre || '-'} (wa.me/${c.numero})\n` +
    `🏷️ ${c.interes || '-'}\n` +
    (c.negocio ? `🏪 ${c.negocio}\n` : '') +
    (c.detalle ? `📝 ${c.detalle}` : '');
  try {
    await sendText(sock, destino, texto);
  } catch (err) {
    console.error('No se pudo avisar al admin:', err.message);
  }
}
