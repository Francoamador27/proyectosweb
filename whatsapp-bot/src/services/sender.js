// Funciones para ENVIAR mensajes por iniciativa del bot (no como respuesta).
import { toJid } from '../utils/message.js';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Manda un texto a un número. Verifica antes que el número tenga WhatsApp. */
export async function sendText(sock, number, text) {
  const jid = toJid(number);
  const [result] = await sock.onWhatsApp(jid);
  if (!result?.exists) {
    throw new Error(`El número ${number} no tiene WhatsApp`);
  }
  return sock.sendMessage(result.jid, { text });
}

/**
 * Manda un mensaje a varios contactos, con pausa entre cada uno.
 * ⚠️ Mandar muchos mensajes seguidos a gente que no te tiene agendado = riesgo de BAN.
 *    Usá pausas largas y solo con clientes que aceptaron recibir mensajes.
 */
export async function sendBulk(sock, contacts, buildText, { delayMs = 5000 } = {}) {
  // TODO: implementalo vos 💪
  //  - recorré `contacts` (array de { name, number })
  //  - armá el texto con buildText(contact)
  //  - usá sendText(...) dentro de un try/catch para que un número malo no corte todo
  //  - esperá `delayMs` entre envío y envío (podés sumarle algo random)
  //  - devolvé un resumen: cuántos OK y cuáles fallaron
  throw new Error('sendBulk todavía no está implementado');
}
