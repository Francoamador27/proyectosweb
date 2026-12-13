// ============================================================
//  AGRUPADOR: espera a que el cliente termine de escribir.
//
//  Mucha gente responde en varios mensajes seguidos:
//     "tengo una ferretería"
//     "en Córdoba"
//     "no tengo web"
//  En vez de responder al primero, el bot junta los mensajes y espera
//  unos segundos de silencio. Cada mensaje nuevo reinicia la espera, y si
//  WhatsApp avisa que el cliente está "escribiendo...", también.
//  Después procesa todo junto, como un solo mensaje.
// ============================================================
import { config } from '../config.js';
import { getText } from '../utils/message.js';

// jid -> { msgs, inicio, segundos, timer, sock, procesar }
const pendientes = new Map();
const suscriptos = new WeakMap(); // sock -> Set de jids a los que pedimos ver "escribiendo..."

/**
 * Suma un mensaje a la espera de ese chat.
 * @param segundos  silencio a esperar después del último mensaje
 * @param procesar  (sock, msgCombinado) => Promise — se llama cuando termina de escribir
 */
export function agrupar(sock, msg, segundos, procesar) {
  const jid = msg.key.remoteJid;
  let pendiente = pendientes.get(jid);
  if (!pendiente) {
    pendiente = { msgs: [], inicio: Date.now(), sock, procesar };
    pendientes.set(jid, pendiente);
    verEscribiendo(sock, jid);
  }
  pendiente.msgs.push(msg);
  pendiente.segundos = segundos;
  programar(jid);
}

/** WhatsApp avisó que el cliente está escribiendo: esperamos un poco más. */
export function clienteEscribiendo(jid) {
  if (pendientes.has(jid)) programar(jid);
}

function programar(jid) {
  const pendiente = pendientes.get(jid);
  clearTimeout(pendiente.timer);
  // nunca esperar más que ESPERA_MAXIMA_SEG desde el primer mensaje
  const quedaDelMaximo = pendiente.inicio + config.esperaMaximaSeg * 1000 - Date.now();
  const espera = Math.max(0, Math.min(pendiente.segundos * 1000, quedaDelMaximo));
  pendiente.timer = setTimeout(() => despachar(jid), espera);
}

async function despachar(jid) {
  const { msgs, sock, procesar } = pendientes.get(jid);
  pendientes.delete(jid);
  try {
    await procesar(sock, combinar(msgs));
  } catch (err) {
    console.error('Error procesando mensaje:', err);
  }
}

/** Varios mensajes -> uno solo, con los textos uno debajo del otro. */
function combinar(msgs) {
  if (msgs.length === 1) return msgs[0];
  const ultimo = msgs.at(-1);
  return {
    ...ultimo,
    message: { conversation: msgs.map(getText).join('\n') },
    agrupados: msgs, // para marcarlos todos como leídos
  };
}

/** Pedirle a WhatsApp que nos avise cuando este cliente está escribiendo. */
function verEscribiendo(sock, jid) {
  if (!suscriptos.has(sock)) suscriptos.set(sock, new Set());
  const yaSuscripto = suscriptos.get(sock);
  if (yaSuscripto.has(jid)) return;
  yaSuscripto.add(jid);
  sock.presenceSubscribe?.(jid).catch(() => {}); // si falla, igual funciona con la espera fija
}
