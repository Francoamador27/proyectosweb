// ============================================================
//  ROUTER: decide qué hacer con cada mensaje que llega.
//  Cuando el mensaje llega acá, YA pasó los filtros (whatsapp/filtros.js):
//  es nuevo, de un chat privado y no lo mandó el bot.
// ============================================================
import { config } from '../config.js';
import { esAdmin } from '../utils/admin.js';
import { getText, normalize, rellenar, primerNombre } from '../utils/message.js';
import { responder } from '../whatsapp/envios.js';
import { respuestas, respuestaPorDefecto } from '../contenido/respuestas.js';
import { commands } from '../commands/index.js';
import {
  estaEnConversacion,
  continuarConversacion,
  iniciarConversacion,
  detectarServicio,
  esSaludo,
  pideMenu,
  estaEnPregunta,
} from './conversation.js';
import { agrupar } from './agrupador.js';
import { estaPausado } from './pausas.js';
import { enModoCliente } from './modoPrueba.js';
import { unaVezCada } from './unaVez.js';
import { buscarPendiente } from '../turnos/pendientes.js';
import { responderRecordatorio } from '../turnos/respuestas.js';

/**
 * Entrada de cada mensaje. Antes de responder, espera a que el cliente termine
 * de escribir (puede mandar la respuesta en 2 o 3 mensajes): ver agrupador.js.
 */
export async function handleMessage(sock, msg) {
  const texto = getText(msg);
  if (!texto) return; // audios, fotos sin texto, stickers... por ahora no los manejamos

  // Esto se responde al instante, sin esperar:
  const inmediato =
    texto.startsWith(config.prefix) || // comandos
    (esAdmin(msg) && !enModoCliente(msg)) || // vos en modo admin
    estaPausado(msg); // chat pausado (no se responde igual)
  if (inmediato) return procesarMensaje(sock, msg);

  // Si le hicimos una pregunta ("¿de qué rubro sos?..."), le damos más tiempo
  const segundos = estaEnPregunta(msg.key.remoteJid) ? config.esperaRespuestaSeg : config.esperaMensajeSeg;
  agrupar(sock, msg, segundos, procesarMensaje);
}

/** Procesa un mensaje (o varios ya juntados en uno). */
async function procesarMensaje(sock, msg) {
  const texto = getText(msg);

  // "ctx" (contexto) junta todo lo que necesita el resto del código sobre este mensaje.
  const ctx = {
    sock,
    msg,
    jid: msg.key.remoteJid,
    texto,
    nombre: primerNombre(msg.pushName),
    responder: (t, opciones) => responder(sock, msg, t, opciones),
  };

  const esComando = texto.startsWith(config.prefix);
  const admin = esAdmin(msg);

  // Tus comandos de admin funcionan SIEMPRE (aunque el chat esté pausado)
  if (admin && esComando) return ejecutarComando(ctx);

  // Tu número de admin recibe los avisos: si no estás en modo cliente (!cliente),
  // el bot no te atiende como cliente (si respondés "ok" a un aviso, no pasa nada).
  if (admin && !enModoCliente(msg)) {
    if (unaVezCada('aviso-admin', ctx.jid, 6)) {
      await ctx.responder('🛠️ Estás en *modo admin*. Para probar el bot como cliente escribí *!cliente*. Todos los comandos: *!ayuda*');
    }
    return;
  }

  // Si estás hablando vos con este cliente, el bot no se mete
  if (estaPausado(msg)) {
    console.log(`⏸️  ${ctx.nombre || ctx.jid}: chat pausado (modo humano)`);
    return;
  }

  console.log(`💬 ${ctx.nombre || ctx.jid}: ${texto}`);

  // 0) Si le mandamos un recordatorio de turno y está respondiendo (src/turnos/)
  const recordatorio = buscarPendiente(msg);
  if (recordatorio) {
    return responderRecordatorio(ctx, recordatorio);
  }

  // 1) Comandos: "!ping", "!menu"...
  if (esComando) {
    return ejecutarComando(ctx);
  }

  // 2) Si está en medio de un menú/preguntas, seguimos ahí (contenido/flujos.js)
  if (estaEnConversacion(ctx.jid)) {
    return continuarConversacion(ctx);
  }

  // 3) Ya dice lo que busca ("quiero aparecer en Google"): vamos directo a ese servicio
  const servicio = detectarServicio(texto);
  if (servicio) {
    return iniciarConversacion(ctx, { paso: servicio, saludar: esSaludo(texto) });
  }

  // 4) Respuestas por palabra clave (contenido/respuestas.js)
  const mensaje = normalize(texto);
  const encontrada = respuestas.find((r) => r.palabras.some((p) => mensaje.includes(normalize(p))));
  if (encontrada) {
    await ctx.responder(rellenar(encontrada.respuesta, { nombre: ctx.nombre }));
    if (encontrada.abrir) await iniciarConversacion(ctx, { paso: encontrada.abrir });
    return;
  }

  // 4b) Saludo o pide el menú ("hola", "menu"...)
  if (esSaludo(texto) || pideMenu(texto)) {
    return iniciarConversacion(ctx);
  }

  // 5) No coincidió nada: contestamos UNA vez cada unas horas, no en cada mensaje
  //    (si el cliente sigue escribiendo su consulta, la lee una persona).
  if (respuestaPorDefecto && unaVezCada('por-defecto', ctx.jid, HORAS_ENTRE_RESPUESTAS_POR_DEFECTO)) {
    await ctx.responder(rellenar(respuestaPorDefecto, { nombre: ctx.nombre }));
  }
}

const HORAS_ENTRE_RESPUESTAS_POR_DEFECTO = 3;

async function ejecutarComando(ctx) {
  const [nombre, ...args] = ctx.texto.slice(config.prefix.length).split(/\s+/);
  const comando = commands[nombre.toLowerCase()];

  if (!comando) {
    const sugerencia = esAdmin(ctx.msg) ? 'ayuda' : 'menu';
    return ctx.responder(`No conozco el comando "${nombre}". Probá ${config.prefix}${sugerencia}`);
  }
  if (comando.soloAdmin && !esAdmin(ctx.msg)) {
    return ctx.responder('Ese comando es solo para el equipo 🙂');
  }
  await comando.run({ ...ctx, args });
}
