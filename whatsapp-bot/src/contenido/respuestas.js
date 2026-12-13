// ============================================================
//  PREGUNTAS Y RESPUESTAS DEL BOT
//  Para agregar una nueva, copiá un bloque { ... } y cambialo.
//
//  - palabras: si el mensaje del cliente CONTIENE alguna de estas,
//              se manda la respuesta. Escribilas en minúscula y
//              sin tildes (el bot ya ignora mayúsculas y tildes).
//  - respuesta: el texto que se envía (o una lista: elige uno al azar).
//               Podés usar {nombre} y se reemplaza por el nombre del cliente.
//
//  - abrir: (opcional) después de responder, abre ese paso de flujos.js
//
//  El orden importa: se usa la PRIMERA que coincida.
//  Ojo: si el mensaje nombra un servicio ("web", "turnos", "Google"...), lo
//  atiende el flujo de ese servicio (flujos.js) antes que estas respuestas.
//  Los menús y preguntas paso a paso van en src/contenido/flujos.js
//  Los datos de la empresa están en src/contenido/negocio.js
// ============================================================
import { empresa } from './negocio.js';

export const respuestas = [
  {
    // Las propuestas dicen "respondé BAJA". TODO: guardar el número en data/bajas.json
    // y que el script de propuestas no les vuelva a escribir.
    palabras: ['baja'],
    respuesta: 'Listo, no te vamos a escribir más. Perdón por la molestia 🙏',
  },
  {
    palabras: ['horario', 'abren', 'cierran', 'atienden'],
    respuesta: `Atendemos ${empresa.horario}. Igual podés dejarnos tu consulta cuando quieras y te respondemos apenas podamos 🙂`,
  },
  {
    palabras: ['precio', 'cuanto sale', 'cuanto cuesta', 'valor', 'presupuesto', 'cotiz'],
    respuesta: [
      'Depende de lo que necesites: cada proyecto lo armamos a medida, así que el presupuesto también 🙂',
      'Cada negocio es distinto, así que lo cotizamos según lo que necesites (sin compromiso) 🙂',
    ],
    abrir: 'que_buscas', // y le preguntamos qué busca, como haría un vendedor
  },
  {
    palabras: ['direccion', 'donde estan', 'ubicacion', 'ubicados'],
    respuesta: `Estamos en ${empresa.ubicacion} 📍\n\nSi querés ver todo lo que hacemos, escribí *menu*.`,
  },
  {
    palabras: ['mail', 'correo', 'email'],
    respuesta: `Nuestro mail es ${empresa.email}. Igual por acá también te atendemos 😉`,
  },
  {
    palabras: ['gracias'],
    respuesta: ['¡De nada, {nombre}! 😊', '¡Gracias a vos! 🙌', '¡Un placer! Cualquier cosa, acá estamos.'],
  },
];

// Qué contestar si no coincide ninguna (o una lista para variar). Poné null para no contestar nada.
// Se manda como mucho una vez cada unas horas por chat, para no repetirlo en cada mensaje.
export const respuestaPorDefecto = [
  'Perdón, no te entendí del todo 😅 Si querés ver lo que hacemos, escribí *menu*. Y si es otra consulta, ' +
    `contámela por acá y te responde alguien del equipo (${empresa.horario}).`,
  'Mmm, no sé si te entendí bien 🤔 Escribí *menu* para ver las opciones, o dejanos tu consulta ' +
    `y te responde una persona del equipo (${empresa.horario}).`,
];
