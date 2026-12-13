// ============================================================
//  FLUJOS DE CONVERSACIÓN — el bot como vendedor
//
//  La idea: saludar, entender qué busca, hacerle UNA pregunta para
//  conocer su negocio y pasárselo a una persona del equipo. Corto.
//
//  Cada "paso" tiene un nombre (la clave) y puede ser de 3 tipos:
//
//  1) MENÚ: muestra opciones. El cliente puede responder con el número
//     o con sus palabras ("aparecer en Google" = opción 4).
//       texto:    lo que se le manda
//       opciones: [{ n: 1, ir: 'paso', palabras: ['web', 'tienda'] }, ...]
//       sinCoincidencia: (opcional) paso al que va si no elige ninguna opción;
//                        lo que escribió se guarda en {mensaje}
//       sinCoincidenciaDetallada: (opcional) igual, pero si escribió un mensaje
//                        largo (ya contó lo que necesita): se guarda en {detalle}
//
//  2) PREGUNTA: el cliente escribe lo que quiera y se guarda.
//       texto:     la pregunta
//       guardar:   nombre del dato donde se guarda la respuesta
//       siguiente: paso al que va después
//
//  3) FINAL: manda el texto y termina la conversación.
//       fin: true
//       accion: (opcional) función que se ejecuta con los datos juntados.
//
//  "texto" puede ser un texto o una LISTA de textos: el bot elige uno al
//  azar cada vez, así no suena siempre igual.
//  "anotar": { dato: valor } guarda algo cuando el cliente pasa por ese paso.
//  En los textos podés usar {nombre} (nombre de WhatsApp) o cualquier dato guardado.
//
//  Las "palabras" se buscan como comienzo de palabra, sin tildes ni mayúsculas:
//  'odontolog' encuentra "odontología" y "odontólogo".
// ============================================================
import { derivarAPersona } from '../handlers/derivar.js';
import { empresa, productos } from './negocio.js';

// Si el cliente no responde en estos minutos, la conversación se olvida
export const minutosInactividad = 30;

// Palabras que abren el menú cuando el cliente no está en una conversación
export const palabrasDeSaludo = ['hola', 'buenas', 'buen dia', 'buenos dias', 'buenas tardes', 'buenas noches'];
export const palabrasDeMenu = ['menu', 'opciones', 'info', 'consulta', 'quisiera saber', 'queria saber'];

// Saludo corto, para cuando el cliente ya dice lo que busca en el primer mensaje
export const saludos = ['¡Hola {nombre}! ¿Cómo va? 👋', '¡Hola {nombre}! Gracias por escribirnos 🙌'];

// ---------- Las opciones del menú principal ----------
// Las palabras también sirven si el cliente escribe directo, sin menú:
// "hola, quiero aparecer en Google" va directo al paso "marketing".
const opcionesMenu = [
  { n: 1, ir: 'web', palabras: ['pagina', 'web', 'sitio', 'tienda', 'ecommerce', 'e-commerce', 'vender online', 'wordpress', 'landing'] },
  { n: 2, ir: 'dental_core', palabras: ['dental', 'odontolog', 'dentista', 'odontograma'] },
  { n: 3, ir: 'biturnos', palabras: ['turno', 'biturnos', 'turnera', 'agenda', 'reserva', 'peluqu', 'estetica', 'barberia', 'consultorio', 'clinica'] },
  { n: 4, ir: 'marketing', palabras: ['google', 'aparecer', 'publicidad', 'publicitar', 'anuncio', 'ads', 'instagram', 'facebook', 'redes', 'marketing', 'maps', 'seo', 'posicionar'] },
  { n: 5, ir: 'bots', palabras: ['bot', 'chatbot', 'asistente virtual', 'respuestas automaticas', 'automatizar whatsapp', 'no doy abasto', 'responder', 'mensajes', 'consultas por whatsapp'] },
  { n: 6, ir: 'a_medida', palabras: ['sistema', 'software', 'a medida', 'aplicacion', 'app', 'automatiz', 'planilla', 'excel'] },
  { n: 7, ir: 'humano', palabras: ['persona', 'humano', 'asesor', 'vendedor', 'hablar con alguien', 'atencion'] },
];

const listaMenu =
  '1. Una página web o tienda online\n' +
  '2. Dental Core, el sistema para odontólogos\n' +
  '3. BiTurnos, para que tus clientes saquen turno solos\n' +
  '4. Aparecer en Google o hacer publicidad\n' +
  '5. Un bot de WhatsApp como este\n' +
  '6. Un sistema a medida para tu negocio\n' +
  '7. Hablar con alguien del equipo\n\n' +
  'Respondeme con el número o contame con tus palabras 😉';

export const flujo = {
  // El paso "inicio" es obligatorio: es donde arranca todo
  inicio: {
    texto: [
      `¡Hola {nombre}! ¿Cómo va? 👋 Soy el asistente de ${empresa.nombre}.\nContame, ¿en qué te podemos dar una mano?\n\n${listaMenu}`,
      `¡Hola {nombre}! Qué bueno que nos escribas 🙌 Soy el asistente de ${empresa.nombre}.\n¿Qué estás buscando para tu negocio?\n\n${listaMenu}`,
      `¡Buenas, {nombre}! Gracias por escribirnos 😊 Soy el asistente de ${empresa.nombre}.\n¿Qué te gustaría lograr?\n\n${listaMenu}`,
    ],
    opciones: opcionesMenu,
    sinCoincidencia: 'consulta_libre',
    sinCoincidenciaDetallada: 'cierre',
  },

  // Mismo menú pero sin saludo (por ejemplo, después de preguntar precios)
  que_buscas: {
    texto: `Contame, ¿qué estás buscando?\n\n${listaMenu}`,
    opciones: opcionesMenu,
    sinCoincidencia: 'consulta_libre',
    sinCoincidenciaDetallada: 'cierre',
  },

  // ---------- Una pregunta por servicio para conocer al cliente ----------
  web: {
    texto: [
      '¡Buenísimo! Una buena web es un vendedor que trabaja las 24 horas 💪\n\n' +
        'Para recomendarte lo mejor, contame un poco:\n' +
        '• ¿A qué se dedica tu negocio?\n' +
        '• ¿Ya tenés web o arrancamos de cero?\n' +
        '• ¿La querés para mostrar lo que hacés o para vender online?',
      '¡Genial! Hoy tener una buena web hace toda la diferencia 🚀\n\n' +
        'Contame así te asesoramos bien:\n' +
        '• ¿De qué rubro es tu negocio?\n' +
        '• ¿Tenés web o empezamos desde cero?\n' +
        '• ¿Querés vender online o más bien mostrar tus servicios?',
    ],
    guardar: 'detalle',
    siguiente: 'cierre',
    anotar: { interes: 'Página web / tienda online' },
  },

  dental_core: {
    texto: [
      `¡Qué bueno! *${productos.dentalCore.nombre}* lo hicimos pensando justamente en consultorios como el tuyo 🦷\n` +
        'Pacientes, historia clínica, odontograma y agenda en un solo lugar, y los recordatorios de turno salen solos por WhatsApp.\n\n' +
        'Contame un poco: ¿cuántos profesionales atienden en el consultorio y cómo manejan hoy la agenda y las historias clínicas?',
    ],
    guardar: 'detalle',
    siguiente: 'cierre',
    anotar: { interes: productos.dentalCore.nombre },
  },

  biturnos: {
    texto: [
      `¡Genial! Con *${productos.biturnos.nombre}* tus clientes sacan turno solos, a cualquier hora, y les llega el recordatorio por WhatsApp. ` +
        'Se terminan los "¿tenés lugar mañana?" y los turnos que se olvidan 📅\n\n' +
        'Contame: ¿qué tipo de negocio tenés y cómo manejás los turnos hoy? (cuaderno, WhatsApp, otra app...)',
    ],
    guardar: 'detalle',
    siguiente: 'cierre',
    anotar: { interes: productos.biturnos.nombre },
  },

  marketing: {
    texto: [
      '¡Excelente! Hoy si no aparecés en Google, te elige la competencia 📈\n\n' +
        'Contame un poco de tu negocio:\n' +
        '• ¿De qué rubro sos y en qué zona trabajás?\n' +
        '• ¿Ya tenés página web o perfil en Google, o arrancás de cero?',
      '¡Buenísimo! Estar bien posicionado en Google es de lo que más clientes trae 🔎\n\n' +
        'Para ver cómo ayudarte, contame:\n' +
        '• ¿A qué te dedicás y en qué zona?\n' +
        '• ¿Ya tenés web, perfil en Google o redes, o empezás de cero?',
    ],
    guardar: 'detalle',
    siguiente: 'cierre',
    anotar: { interes: 'Aparecer en Google / publicidad' },
  },

  bots: {
    texto: [
      '¡Justo estás hablando con uno! 😄 Un bot así le responde a tus clientes al toque, de día y de noche, y te pasa la charla cuando hace falta.\n\n' +
        'Contame: ¿a qué se dedica tu negocio y qué es lo que más te preguntan tus clientes por WhatsApp?',
    ],
    guardar: 'detalle',
    siguiente: 'cierre',
    anotar: { interes: 'Bot de WhatsApp' },
  },

  a_medida: {
    texto: [
      '¡Me encanta! Los sistemas a medida son lo que más disfrutamos hacer 🛠️\n\n' +
        'Contame: ¿a qué se dedica tu negocio y qué tarea te gustaría dejar de hacer a mano o con planillas?',
    ],
    guardar: 'detalle',
    siguiente: 'cierre',
    anotar: { interes: 'Sistema a medida' },
  },

  // Si escribió algo que no coincide con ninguna opción, igual lo atendemos
  consulta_libre: {
    texto: [
      '¡Dale! Para pasarte con la persona indicada del equipo, contame un poquito más: ¿a qué se dedica tu negocio y qué te gustaría lograr?',
    ],
    guardar: 'detalle',
    siguiente: 'cierre',
    anotar: { interes: 'Consulta general' },
  },

  // ---------- Cierre: se lo pasa a una persona del equipo ----------
  cierre: {
    texto: [
      '¡Buenísimo, {nombre}! Con eso ya tenemos una idea clara 🙌\n' +
        'Te paso con alguien del equipo para armarte una propuesta a medida. Te escribe por acá en breve ' +
        `(atendemos ${empresa.horario}).`,
      '¡Gracias, {nombre}! Me encanta lo que me contás 😊\n' +
        'Ya le pasé todo a una persona del equipo, que te va a escribir por este chat para mostrarte cómo podemos ayudarte ' +
        `(atendemos ${empresa.horario}).`,
    ],
    fin: true,
    // Guarda la consulta, te avisa, pausa el bot y marca el chat como "esperando persona"
    accion: (datos, ctx) => derivarAPersona(ctx, datos),
  },

  // ---------- Pidió hablar con una persona ----------
  humano: {
    texto: [
      `¡Dale, {nombre}! Ya le aviso a alguien del equipo para que te escriba por acá. Atendemos ${empresa.horario} 🙂`,
      `¡Claro! En un ratito te escribe una persona del equipo por este chat. Atendemos ${empresa.horario}.`,
    ],
    fin: true,
    accion: (datos, ctx) => derivarAPersona(ctx, { ...datos, interes: 'Pidió hablar con una persona' }),
  },
};
