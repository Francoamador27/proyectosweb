// ============================================================
//  MODO HUMANO: si VOS escribís en un chat desde el celular,
//  el bot se calla en ese chat para no pisarte.
//
//  PAUSA_HUMANO_HORAS=0 (por defecto) → se calla PARA SIEMPRE en ese
//  chat, hasta que lo reactives con !reset <numero>.
//  Con un número de horas, vuelve a responder pasado ese tiempo.
//
//  Se guarda en data/pausas.json para no perderlo si se reinicia el bot.
// ============================================================
import { config } from '../config.js';
import { esChatPrivado, esNuevo } from '../whatsapp/filtros.js';
import { fueEnviadoPorBot } from '../whatsapp/envios.js';
import { jidToNumber } from '../utils/message.js';
import { readFileSync, writeFileSync } from 'node:fs';
import { marcarAtendido } from './esperando.js';

const PROPUESTAS = new URL('../../data/propuestas.json', import.meta.url);
const ARCHIVO = new URL('../../data/pausas.json', import.meta.url);

// jid -> { hasta (timestamp en ms, o null = para siempre), numeros (todos los números de ese chat) }
const pausados = new Map(Object.entries(leerPausas()));

function leerPausas() {
  try {
    return JSON.parse(readFileSync(ARCHIVO, 'utf8'));
  } catch {
    return {}; // todavía no hay pausas guardadas
  }
}

const guardar = () => writeFileSync(ARCHIVO, JSON.stringify(Object.fromEntries(pausados), null, 2));

/** Texto para los logs: "para siempre" o "por 6 hs". */
export const duracionPausa = (horas = config.pausaHumanoHoras) => (horas > 0 ? `por ${horas} hs` : 'para siempre');

// Un mismo chat puede venir como número (@s.whatsapp.net) o id anónimo (@lid):
// pausamos y consultamos por los dos para no fallar.
const jidsDe = (msg) => [msg.key.remoteJid, msg.key.remoteJidAlt].filter(Boolean);

/** Pausa el bot en el chat de este mensaje. Con 0 horas, para siempre. */
export function pausarChat(msg, horas = config.pausaHumanoHoras) {
  const hasta = horas > 0 ? Date.now() + horas * 3_600_000 : null;
  const numeros = jidsDe(msg).map(jidToNumber);
  for (const jid of jidsDe(msg)) pausados.set(jid, { hasta, numeros });
  guardar();
}

/** Saca la pausa de un chat (lo usa !reset). */
export function despausar(numeros) {
  for (const [jid, pausa] of pausados) {
    if (pausa.numeros.some((n) => numeros.includes(n))) pausados.delete(jid);
  }
  guardar();
}

/** true si el bot no debe responder en el chat de este mensaje. */
export function estaPausado(msg) {
  return pausadoManual(msg) || recibioPropuesta(msg);
}

function pausadoManual(msg) {
  return jidsDe(msg).some((jid) => {
    const pausa = pausados.get(jid);
    if (!pausa) return false;
    if (pausa.hasta !== null && Date.now() > pausa.hasta) {
      pausados.delete(jid);
      guardar();
      return false;
    }
    return true;
  });
}

/** Se llama con cada mensaje que sale de tu número (lo mande el bot o vos). */
export async function registrarMensajePropio(msg, sock) {
  if (!esChatPrivado(msg.key.remoteJid) || !esNuevo(msg)) return;
  if (fueEnviadoPorBot(msg.key.id)) return; // lo mandó el bot, no vos

  pausarChat(msg);
  console.log(`🙋 Escribiste vos en ${msg.key.remoteJid}: bot pausado ahí ${duracionPausa()}`);
  await marcarAtendido(msg, sock); // si estaba "esperando persona", ya no
}

/**
 * Los clientes a los que se les mandó una propuesta (data/propuestas.json, estado "enviada")
 * los atendés vos: el bot nunca les responde.
 */
function recibioPropuesta(msg) {
  let propuestas;
  try {
    propuestas = JSON.parse(readFileSync(PROPUESTAS, 'utf8'));
  } catch {
    return false; // todavía no hay propuestas
  }
  const enviadas = new Set(
    propuestas.filter((p) => p.estado === 'enviada').map((p) => String(p.numero).replace(/\D/g, ''))
  );
  return jidsDe(msg).some((jid) => enviadas.has(jidToNumber(jid)));
}
