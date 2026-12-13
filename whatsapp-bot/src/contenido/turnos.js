// ============================================================
//  TEXTOS DE RECORDATORIOS DE TURNOS. Cambialos a gusto.
// ============================================================
import { fechaLinda } from '../utils/fechas.js';

const conQuien = (t) => (t.profesional ? ` con ${t.profesional}` : '');

export const textos = {
  recordatorio: (t) =>
    `Hola ${t.paciente.nombre} 👋\n` +
    `Te recordamos tu turno *${fechaLinda(t.fecha)} a las ${t.hora}*${conQuien(t)}.\n\n` +
    `Respondé con un número:\n` +
    `1️⃣ Confirmo\n` +
    `2️⃣ Necesito cambiar el horario\n` +
    `3️⃣ Cancelar el turno`,

  confirmado: (t) => `✅ ¡Gracias! Tu turno del *${fechaLinda(t.fecha)} a las ${t.hora}* quedó confirmado.`,

  cancelado: () => '❌ Listo, tu turno quedó cancelado. Cuando quieras sacar otro, escribinos.',

  opciones: (horarios) =>
    `📅 Estos son los próximos horarios libres:\n\n` +
    horarios.map((h, i) => `${i + 1}. ${fechaLinda(h.fecha)} ${h.hora}${conQuien(h)}`).join('\n') +
    `\n\nRespondé con el número del que prefieras, o *0* para hablar con una persona.`,

  reprogramado: (h) => `✅ Listo, tu turno pasó al *${fechaLinda(h.fecha)} a las ${h.hora}*${conQuien(h)}. ¡Te esperamos!`,

  noEntendi: (paso) =>
    paso === 'eligiendo'
      ? '🙈 No entendí. Respondé con el número del horario, o *0* para hablar con una persona.'
      : '🙈 No entendí. Respondé *1* para confirmar, *2* para cambiar el horario o *3* para cancelar.',

  derivado: () => '🙋 Te va a escribir una persona del consultorio en breve.',

  sinDisponibilidad: () => '😕 No encontramos horarios libres en los próximos días. Te va a escribir una persona del consultorio.',

  error: () => '😕 Tuvimos un problema técnico. Te va a escribir una persona del consultorio en breve.',
};
