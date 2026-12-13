import { config } from '../config.js';
import { jidToNumber } from './message.js';
import { esChatConmigo } from '../whatsapp/yo.js';

/**
 * true si el mensaje lo mandaste vos:
 * - desde tu chat "Mensaje para mí" (mismo número que el bot), o
 * - desde ADMIN_NUMBER, si usás otro celular para administrar.
 */
export function esAdmin(msg) {
  if (msg.key.fromMe && esChatConmigo(msg)) return true;
  if (!config.adminNumber) return false;
  const admin = config.adminNumber.replace(/\D/g, '');
  return [msg.key.remoteJid, msg.key.remoteJidAlt].filter(Boolean).some((jid) => jidToNumber(jid) === admin);
}
