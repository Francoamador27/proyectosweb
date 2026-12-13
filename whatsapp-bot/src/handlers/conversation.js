// Motor de conversaciones: recuerda en qué paso está cada cliente
// y avanza según lo que responde. Los pasos se definen en src/contenido/flujos.js
import { flujo, saludos, palabrasDeSaludo, palabrasDeMenu, minutosInactividad } from '../contenido/flujos.js';
import { normalize, rellenar, jidToNumber } from '../utils/message.js';

// jid del cliente -> { paso, datos, ultimo }
// Ojo: está en memoria, si reiniciás el bot se pierde (está bien para empezar).
const conversaciones = new Map();

// Un mensaje con al menos estas palabras se considera "ya contó lo que necesita"
const PALABRAS_MENSAJE_DETALLADO = 6;

/** true si el cliente está en medio de una conversación (y no se venció) */
export function estaEnConversacion(jid) {
  const conv = conversaciones.get(jid);
  if (!conv) return false;

  const vencida = Date.now() - conv.ultimo > minutosInactividad * 60_000;
  if (vencida) {
    conversaciones.delete(jid);
    return false;
  }
  return true;
}

/** Olvida la conversación en curso de esos números (lo usa !reset). */
export function olvidarConversacion(numeros) {
  for (const [jid, conv] of conversaciones) {
    if (conv.numeros?.some((n) => numeros.includes(n)) || numeros.includes(jidToNumber(jid))) {
      conversaciones.delete(jid);
    }
  }
}

/** true si el bot le hizo una pregunta abierta y está esperando la respuesta. */
export function estaEnPregunta(jid) {
  return estaEnConversacion(jid) && Boolean(flujo[conversaciones.get(jid).paso]?.guardar);
}

// ------------------------------------------------------------
//  Entender lo que escribe el cliente
// ------------------------------------------------------------

/**
 * true si "palabra" aparece en el texto como comienzo de una palabra.
 * Así "odontolog" encuentra "odontología", pero "app" NO encuentra "whatsapp".
 */
function contienePalabra(texto, palabra) {
  const escapada = normalize(palabra).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(^|[^a-z0-9])${escapada}`).test(texto);
}

const contieneAlguna = (texto, palabras) => palabras.some((p) => contienePalabra(normalize(texto), p));

/** Si el mensaje es cortito y tiene un número ("4", "la 4", "opción 4", "4️⃣"), lo devuelve. */
function numeroElegido(texto) {
  const numeros = texto.match(/\d+/g);
  if (numeros?.length !== 1 || texto.length > 15) return null;
  return numeros[0];
}

/**
 * Busca qué opción eligió el cliente: por número o por palabras.
 * opciones: [{ n: 1, ir: 'paso', palabras: ['web', 'tienda'] }, ...]
 * Devuelve el nombre del paso al que hay que ir, o null.
 */
function buscarOpcion(opciones, texto) {
  const numero = numeroElegido(texto);
  if (numero) {
    const porNumero = opciones.find((o) => String(o.n) === numero);
    if (porNumero) return porNumero.ir;
  }
  return opciones.find((o) => o.palabras && contieneAlguna(texto, o.palabras))?.ir ?? null;
}

/** "Hola", "buenas", "buen día"... */
export const esSaludo = (texto) => contieneAlguna(texto, palabrasDeSaludo);

/** "menu", "opciones", "info"... */
export const pideMenu = (texto) => contieneAlguna(texto, palabrasDeMenu);

/**
 * Si el cliente ya dice lo que busca ("quiero aparecer en Google"),
 * devuelve el paso de ese servicio para ir directo, sin mostrar el menú.
 * Solo por palabras: un número suelto fuera de una charla no significa nada.
 */
export const detectarServicio = (texto) =>
  flujo.inicio.opciones.find((o) => o.palabras && contieneAlguna(texto, o.palabras))?.ir ?? null;

// ------------------------------------------------------------
//  Avanzar en la conversación
// ------------------------------------------------------------

/**
 * Empieza una conversación.
 * @param paso     dónde arranca ('inicio' = menú, o directo un servicio)
 * @param saludar  si el cliente saludó y vamos directo a un servicio, lo saludamos antes
 */
export async function iniciarConversacion(ctx, { paso = 'inicio', saludar = false } = {}) {
  const numeros = [ctx.msg.key.remoteJid, ctx.msg.key.remoteJidAlt].filter(Boolean).map(jidToNumber);
  const conv = { paso, datos: { nombre: ctx.nombre }, ultimo: Date.now(), numeros };
  conversaciones.set(ctx.jid, conv);
  const prefijo = saludar && paso !== 'inicio' ? rellenar(saludos, conv.datos) + '\n\n' : '';
  await mostrarPaso(ctx, conv, prefijo);
}

export async function continuarConversacion(ctx) {
  const conv = conversaciones.get(ctx.jid);
  conv.ultimo = Date.now();
  const respuesta = normalize(ctx.texto.trim());

  // Palabras que funcionan en cualquier paso
  if (respuesta === 'menu') return irA(ctx, conv, 'inicio');
  if (respuesta === 'salir') {
    conversaciones.delete(ctx.jid);
    return ctx.responder('¡Dale! Cuando quieras, escribime *menu* y seguimos 👋');
  }

  const paso = flujo[conv.paso];

  // Paso tipo MENÚ: entiende el número o lo que escribió con sus palabras
  if (paso.opciones) {
    const destino = buscarOpcion(paso.opciones, ctx.texto);
    if (destino) return irA(ctx, conv, destino);

    // No coincide con ninguna opción: en vez de insistir, lo tomamos como
    // su consulta y seguimos (un buen vendedor no hace repetir al cliente).
    const palabras = ctx.texto.trim().split(/\s+/).length;
    if (paso.sinCoincidenciaDetallada && palabras >= PALABRAS_MENSAJE_DETALLADO) {
      conv.datos.detalle = ctx.texto.trim(); // ya contó lo que necesita: no le volvemos a preguntar
      return irA(ctx, conv, paso.sinCoincidenciaDetallada);
    }
    if (paso.sinCoincidencia) {
      conv.datos.mensaje = ctx.texto.trim();
      return irA(ctx, conv, paso.sinCoincidencia);
    }
    await ctx.responder('Perdón, no te entendí 😅 Mandame el número de la opción o contame con tus palabras:');
    return mostrarPaso(ctx, conv);
  }

  // Paso tipo PREGUNTA: guardamos lo que escribió y seguimos
  if (paso.guardar) {
    conv.datos[paso.guardar] = ctx.texto.trim();
    return irA(ctx, conv, paso.siguiente);
  }
}

async function irA(ctx, conv, nombrePaso) {
  if (!flujo[nombrePaso]) {
    throw new Error(`El paso "${nombrePaso}" no existe en contenido/flujos.js`);
  }
  conv.paso = nombrePaso;
  await mostrarPaso(ctx, conv);
}

async function mostrarPaso(ctx, conv, prefijo = '') {
  const paso = flujo[conv.paso];
  if (paso.anotar) Object.assign(conv.datos, paso.anotar); // ej: { interes: 'Dental Core' }
  await ctx.responder(prefijo + rellenar(paso.texto, conv.datos));

  if (paso.fin) {
    conversaciones.delete(ctx.jid);
    await paso.accion?.(conv.datos, ctx);
  }
}
