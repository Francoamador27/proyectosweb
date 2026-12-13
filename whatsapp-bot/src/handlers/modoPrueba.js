// ============================================================
//  MODO PRUEBA: desde tu número de admin podés probar el bot
//  como si fueras un cliente (!cliente) y volver (!admin).
//  Y reiniciar cualquier chat para probar de cero (!reset).
// ============================================================
import { jidToNumber } from '../utils/message.js';
import { despausar } from './pausas.js';
import { olvidarConversacion } from './conversation.js';
import { quitarEsperando } from './esperando.js';
import { olvidarUnaVez } from './unaVez.js';

export const HORAS_MODO_CLIENTE = 2; // se apaga solo, por si te olvidás

const modoCliente = new Map(); // número del admin -> hasta cuándo
export const numerosDe = (msg) => [msg.key.remoteJid, msg.key.remoteJidAlt].filter(Boolean).map(jidToNumber);

export function activarModoCliente(msg) {
  const hasta = Date.now() + HORAS_MODO_CLIENTE * 3_600_000;
  for (const n of numerosDe(msg)) modoCliente.set(n, hasta);
}

export function desactivarModoCliente(msg) {
  for (const n of numerosDe(msg)) modoCliente.delete(n);
}

export function enModoCliente(msg) {
  return numerosDe(msg).some((n) => {
    const hasta = modoCliente.get(n);
    if (!hasta) return false;
    if (Date.now() > hasta) {
      modoCliente.delete(n);
      return false;
    }
    return true;
  });
}

/**
 * Deja un chat como nuevo: sin conversación en curso, sin pausa,
 * fuera de la lista de espera y sin etiqueta.
 */
export async function reiniciarChat(numeros, sock) {
  olvidarConversacion(numeros);
  despausar(numeros);
  olvidarUnaVez(numeros);
  await quitarEsperando(numeros, sock);
}
