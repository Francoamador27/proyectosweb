// ============================================================
//  CLIENTES ESPERANDO A UNA PERSONA
//
//  Cuando el bot le pasa un cliente al equipo:
//   1. El chat queda como NO LEÍDO en tu celular (para que lo veas).
//   2. Se le pone la etiqueta "Esperando persona" (solo WhatsApp Business).
//   3. Si nadie le responde en X minutos (en horario de atención), te
//      vuelve a avisar por WhatsApp.
//  Cuando le escribís vos desde el celular, deja de estar "esperando"
//  y se le saca la etiqueta.
//
//  Se guarda en data/esperando.json para no perderlo si reiniciás el bot.
// ============================================================
import { readFileSync, writeFileSync } from 'node:fs';
import { config } from '../config.js';
import { normalize, jidToNumber } from '../utils/message.js';
import { horaActual } from '../utils/fechas.js';
import { sendText } from '../services/sender.js';
import { numeroAvisos } from '../whatsapp/yo.js';

const ARCHIVO = new URL('../../data/esperando.json', import.meta.url);
const ARCHIVO_ETIQUETAS = new URL('../../data/etiquetas.json', import.meta.url);

const leer = (url, porDefecto) => {
  try {
    return JSON.parse(readFileSync(url, 'utf8'));
  } catch {
    return porDefecto;
  }
};

// jid -> { jids, nombre, numero, interes, detalle, desde, avisos }
const esperando = leer(ARCHIVO, {});
// nombre de etiqueta (normalizado) -> id de etiqueta en WhatsApp
const etiquetas = leer(ARCHIVO_ETIQUETAS, {});

const guardar = () => writeFileSync(ARCHIVO, JSON.stringify(esperando, null, 2));
const jidsDe = (msg) => [msg.key.remoteJid, msg.key.remoteJidAlt].filter(Boolean);
const idEtiquetaEsperando = () => etiquetas[normalize(config.etiquetaEsperando)];

// ------------------------------------------------------------
//  Etiquetas de WhatsApp Business
// ------------------------------------------------------------

/**
 * WhatsApp nos manda las etiquetas que tenés creadas (evento "labels.edit").
 * Las guardamos para saber el id de "Esperando persona".
 * Se llama una vez por conexión, apenas se crea el socket.
 */
export function escucharEtiquetas(sock) {
  sock.ev.on('labels.edit', (etiqueta) => {
    const clave = normalize(etiqueta.name ?? '');
    if (!clave) return;
    if (etiqueta.deleted) delete etiquetas[clave];
    else etiquetas[clave] = etiqueta.id;
    writeFileSync(ARCHIVO_ETIQUETAS, JSON.stringify(etiquetas, null, 2));
  });
}

async function ponerEtiqueta(sock, jid) {
  const id = idEtiquetaEsperando();
  if (!id) {
    if (config.debug) {
      console.log(`🏷️  No encontré la etiqueta "${config.etiquetaEsperando}" (creala en WhatsApp Business; ver README)`);
    }
    return;
  }
  try {
    await sock.addChatLabel(jid, id);
  } catch (err) {
    console.error('🏷️  No se pudo poner la etiqueta:', err.message);
  }
}

async function sacarEtiqueta(sock, jid) {
  const id = idEtiquetaEsperando();
  if (!id) return;
  try {
    await sock.removeChatLabel(jid, id);
  } catch (err) {
    console.error('🏷️  No se pudo sacar la etiqueta:', err.message);
  }
}

// ------------------------------------------------------------
//  Esperando / atendido
// ------------------------------------------------------------

/** El bot le pasó este cliente a una persona. */
export async function marcarEsperando(ctx, datos = {}) {
  esperando[ctx.jid] = {
    jids: jidsDe(ctx.msg),
    nombre: datos.cliente || ctx.nombre || '',
    numero: jidToNumber(ctx.msg.key.remoteJidAlt || ctx.msg.key.remoteJid),
    interes: datos.interes ?? '',
    detalle: datos.detalle ?? '',
    desde: Date.now(),
    avisos: 1, // el primer aviso ya lo manda guardarConsulta
  };
  guardar();

  // Que el chat aparezca como no leído en tu celular
  try {
    await ctx.sock.chatModify(
      { markRead: false, lastMessages: [{ key: ctx.msg.key, messageTimestamp: ctx.msg.messageTimestamp }] },
      ctx.jid
    );
  } catch (err) {
    console.error('No se pudo marcar el chat como no leído:', err.message);
  }

  await ponerEtiqueta(ctx.sock, ctx.jid);
}

/** Escribiste vos en ese chat: ya está atendido. */
export async function marcarAtendido(msg, sock) {
  const jids = jidsDe(msg);
  const clave = Object.keys(esperando).find((k) => esperando[k].jids.some((j) => jids.includes(j)));
  if (!clave) return;

  const { nombre, numero } = esperando[clave];
  delete esperando[clave];
  guardar();
  console.log(`✅ Atendiendo a ${nombre || numero}: deja de estar en espera`);
  await sacarEtiqueta(sock, clave);
}

/** Saca de la lista de espera a esos números (lo usa !reset). */
export async function quitarEsperando(numeros, sock) {
  for (const [clave, cliente] of Object.entries(esperando)) {
    const suyos = [cliente.numero, ...cliente.jids.map(jidToNumber)];
    if (!suyos.some((n) => numeros.includes(n))) continue;
    delete esperando[clave];
    guardar();
    await sacarEtiqueta(sock, clave);
  }
}

/** Lista de clientes esperando, del que espera hace más tiempo al más nuevo. */
export const listaEsperando = () => Object.values(esperando).sort((a, b) => a.desde - b.desde);

export const minutosEsperando = (cliente) => Math.round((Date.now() - cliente.desde) / 60_000);

// ------------------------------------------------------------
//  Recordatorio al admin si nadie respondió
// ------------------------------------------------------------

const MAX_AVISOS = 3;
let revisando = null;

/** Revisa cada 5 minutos. Se llama al conectar (una sola vez). */
export function iniciarAvisosDeEspera(obtenerSocket) {
  if (revisando) return;
  revisando = setInterval(() => avisarEsperas(obtenerSocket()).catch((e) => console.error(e.message)), 5 * 60_000);
}

function enHorarioDeAtencion() {
  const dia = new Date().getDay(); // 0 = domingo, 6 = sábado
  const hora = horaActual();
  return dia >= 1 && dia <= 5 && hora >= config.atencionDesde && hora <= config.atencionHasta;
}

export async function avisarEsperas(sock, { ignorarHorario = false } = {}) {
  if (!sock || (!ignorarHorario && !enHorarioDeAtencion())) return;
  const destino = numeroAvisos();
  if (!destino) return;

  for (const cliente of listaEsperando()) {
    const tocaAviso = minutosEsperando(cliente) >= config.avisoEsperaMinutos * cliente.avisos;
    if (!tocaAviso || cliente.avisos >= MAX_AVISOS) continue;

    cliente.avisos++;
    guardar();
    await sendText(
      sock,
      destino,
      `⏳ *${cliente.nombre || 'Un cliente'}* está esperando hace ${minutosEsperando(cliente)} minutos.\n` +
        `🏷️ ${cliente.interes || '-'}\n👉 wa.me/${cliente.numero}`
    ).catch((err) => console.error('No se pudo avisar al admin:', err.message));
  }
}
