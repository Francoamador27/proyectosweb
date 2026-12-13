// ============================================================
//  FILTROS: qué mensajes entrantes el bot IGNORA.
//  Todo mensaje pasa por acá antes de llegar a la lógica.
// ============================================================
import { isPnUser, isLidUser } from 'baileys';

// Momento en que arrancó el bot (en segundos, como los timestamps de WhatsApp).
// Todo mensaje anterior a esto es "viejo" (historial, pendientes de cuando estaba apagado).
const INICIO_BOT = Math.floor(Date.now() / 1000);

// IDs ya procesados, para no responder dos veces el mismo mensaje
// (puede pasar cuando se reconecta). Guardamos solo los últimos 1000.
const procesados = new Set();
const MAX_PROCESADOS = 1000;

/**
 * Solo chats privados con una persona.
 * - @s.whatsapp.net = número de teléfono
 * - @lid            = id anónimo (WhatsApp lo usa cada vez más en lugar del número)
 * Quedan afuera: grupos (@g.us), estados y listas (@broadcast), canales (@newsletter).
 */
export const esChatPrivado = (jid) => Boolean(isPnUser(jid) || isLidUser(jid));

/** Devuelve el motivo por el que hay que ignorar el mensaje, o null si hay que procesarlo. */
export function motivoParaIgnorar(msg) {
  const jid = msg.key?.remoteJid;

  if (!msg.message) return 'sin contenido';
  if (msg.key.fromMe) return 'lo mandé yo';
  if (!esChatPrivado(jid)) return `no es chat privado (${jid})`;
  if (esDeSistema(msg.message)) return 'mensaje de sistema (reacción, borrado, edición...)';
  if (!esNuevo(msg)) return 'mensaje viejo (anterior al arranque del bot)';
  if (procesados.has(msg.key.id)) return 'duplicado';

  recordar(msg.key.id);
  return null;
}

/** true si el mensaje es posterior al arranque del bot */
export const esNuevo = (msg) => timestamp(msg) >= INICIO_BOT;

function esDeSistema(m) {
  return Boolean(m.protocolMessage || m.reactionMessage || m.senderKeyDistributionMessage);
}

// El timestamp puede venir como número o como objeto "Long"
function timestamp(msg) {
  const ts = msg.messageTimestamp;
  return Number(typeof ts === 'object' ? ts?.toString() : ts) || 0;
}

function recordar(id) {
  procesados.add(id);
  if (procesados.size > MAX_PROCESADOS) {
    procesados.delete(procesados.values().next().value); // borra el más viejo
  }
}
