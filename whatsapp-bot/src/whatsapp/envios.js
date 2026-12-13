// ============================================================
//  ENVÍOS: todo lo que el bot manda pasa por acá.
// ============================================================
import { esChatPrivado } from './filtros.js';

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

// IDs de los mensajes que mandó el bot, para distinguirlos de los que mandás
// vos desde el celular (los dos salen "de tu número").
const enviadosPorBot = new Set();
export const fueEnviadoPorBot = (id) => enviadosPorBot.has(id);

/**
 * Protección: reemplaza sock.sendMessage por una versión que se NIEGA a
 * enviar a grupos, estados o canales. Así, aunque por error escribas código
 * que intente mandar a un grupo, no sale nada.
 */
export function protegerEnvios(sock) {
  const enviarOriginal = sock.sendMessage.bind(sock);

  sock.sendMessage = async (jid, contenido, opciones) => {
    if (!esChatPrivado(jid)) {
      console.warn(`⛔ Envío bloqueado: ${jid} no es un chat privado`);
      return;
    }
    const enviado = await enviarOriginal(jid, contenido, opciones);
    if (enviado?.key?.id) {
      enviadosPorBot.add(enviado.key.id);
      if (enviadosPorBot.size > 1000) enviadosPorBot.delete(enviadosPorBot.values().next().value);
    }
    return enviado;
  };
}

/**
 * Responde como lo haría una persona: marca el mensaje como leído,
 * muestra "escribiendo..." un momento y después manda el texto.
 * (Responder instantáneo siempre es más sospechoso para WhatsApp.)
 */
export async function responder(sock, msg, texto, { citar = false } = {}) {
  const jid = msg.key.remoteJid;

  await sock.readMessages((msg.agrupados ?? [msg]).map((m) => m.key)); // si eran varios, todos
  await sock.sendPresenceUpdate('composing', jid);
  await esperar(Math.min(500 + texto.length * 20, 3000)); // más largo el texto, más "tarda en escribir"
  await sock.sendPresenceUpdate('paused', jid);

  return sock.sendMessage(jid, { text: texto }, citar ? { quoted: msg } : undefined);
}
