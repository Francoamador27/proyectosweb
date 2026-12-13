// Helpers para leer mensajes de Baileys (que vienen bastante anidados).

/** Saca el texto de un mensaje, venga como venga (texto simple, extendido, caption de imagen...). */
export function getText(msg) {
  const m = msg.message;
  if (!m) return '';
  return (
    m.conversation ||
    m.extendedTextMessage?.text ||
    m.imageMessage?.caption ||
    m.videoMessage?.caption ||
    ''
  ).trim();
}

/** Convierte un número (ej: "5491112345678") en un JID de WhatsApp */
export function toJid(number) {
  const clean = String(number).replace(/\D/g, '');
  return `${clean}@s.whatsapp.net`;
}

/** Convierte un JID en número "limpio". OJO: en Baileys 7 algunos chats llegan como @lid (id anónimo). */
export const jidToNumber = (jid) => jid?.split('@')[0].split(':')[0];

/** Pasa a minúscula y saca tildes: "Dirección" -> "direccion" */
export const normalize = (text) =>
  text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/** Si recibe una lista, devuelve un elemento al azar; si no, lo devuelve tal cual. */
export const elegir = (x) => (Array.isArray(x) ? x[Math.floor(Math.random() * x.length)] : x);

/**
 * Reemplaza {clave} por el dato guardado y emprolija si quedó vacío.
 * Ej: "¡Hola {nombre}!" con nombre vacío -> "¡Hola!" (en vez de "¡Hola !")
 */
export function rellenar(texto, datos) {
  return elegir(texto)
    .replace(/\{(\w+)\}/g, (_, clave) => datos[clave] ?? '')
    .replace(/ +([!,.?])/g, '$1') // "Hola !" -> "Hola!"
    .replace(/,([!.?])/g, '$1'); // "De nada,!" -> "De nada!"
}

/** "Ana María Gómez" -> "Ana" · "💅 Nails Ana" -> "Nails" · sin nombre -> "" */
export const primerNombre = (pushName = '') =>
  pushName.split(/\s+/).find((palabra) => /\p{L}/u.test(palabra)) ?? '';
