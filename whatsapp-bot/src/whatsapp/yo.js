// ============================================================
//  "YO": el número con el que está conectado el bot.
//  Como usás el mismo número para el bot y para atender, los avisos
//  van a tu chat "Mensaje para mí" y desde ahí podés mandar comandos.
// ============================================================
import { jidToNumber } from '../utils/message.js';
import { config } from '../config.js';

let misNumeros = []; // número de teléfono y id anónimo (@lid) de la cuenta

/** Se llama al conectar, con sock.user ({ id, lid }). */
export function registrarYo(usuario) {
  misNumeros = [usuario?.id, usuario?.lid].filter(Boolean).map(jidToNumber);
}

/** Mi número de teléfono (ej: "5493511234567"). */
export const miNumero = () => misNumeros[0] ?? '';

/** true si el mensaje es del chat "Mensaje para mí" (conmigo mismo). */
export function esChatConmigo(msg) {
  return [msg.key.remoteJid, msg.key.remoteJidAlt]
    .filter(Boolean)
    .some((jid) => misNumeros.includes(jidToNumber(jid)));
}

/**
 * A dónde mandar los avisos al equipo: ADMIN_NUMBER si lo completaste
 * (por si querés recibirlos en otro celular), si no, a vos mismo.
 */
export const numeroAvisos = () => config.adminNumber.replace(/\D/g, '') || miNumero();
