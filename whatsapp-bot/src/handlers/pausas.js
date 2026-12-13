// ============================================================
//  MODO HUMANO: si VOS escribís en un chat desde el celular,
//  el bot se calla en ese chat por un rato para no pisarte.
// ============================================================
import { config } from '../config.js';
import { esChatPrivado, esNuevo } from '../whatsapp/filtros.js';
import { fueEnviadoPorBot } from '../whatsapp/envios.js';
import { jidToNumber } from '../utils/message.js';
import { readFileSync } from 'node:fs';
import { marcarAtendido } from './esperando.js';

const PROPUESTAS = new URL('../../data/propuestas.json', import.meta.url);

// jid -> { hasta (timestamp en ms), numeros (todos los números de ese chat) }
const pausados = new Map();

// Un mismo chat puede venir como número (@s.whatsapp.net) o id anónimo (@lid):
// pausamos y consultamos por los dos para no fallar.
const jidsDe = (msg) => [msg.key.remoteJid, msg.key.remoteJidAlt].filter(Boolean);

/** Pausa el bot en el chat de este mensaje. */
export function pausarChat(msg, horas = config.pausaHumanoHoras) {
  const hasta = Date.now() + horas * 3_600_000;
  const numeros = jidsDe(msg).map(jidToNumber);
  for (const jid of jidsDe(msg)) pausados.set(jid, { hasta, numeros });
}

/** Saca la pausa de un chat (lo usa !reset). */
export function despausar(numeros) {
  for (const [jid, pausa] of pausados) {
    if (pausa.numeros.some((n) => numeros.includes(n))) pausados.delete(jid);
  }
}

/** true si el bot no debe responder en el chat de este mensaje. */
export function estaPausado(msg) {
  return pausadoManual(msg) || recibioPropuesta(msg);
}

function pausadoManual(msg) {
  return jidsDe(msg).some((jid) => {
    const hasta = pausados.get(jid)?.hasta;
    if (!hasta) return false;
    if (Date.now() > hasta) {
      pausados.delete(jid);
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
  console.log(`🙋 Escribiste vos en ${msg.key.remoteJid}: bot pausado ahí por ${config.pausaHumanoHoras} hs`);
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
