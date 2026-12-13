// ============================================================
//  Respuestas del paciente a un recordatorio:
//    1 = confirma  |  2 = cambiar horario  |  3 = cancela
// ============================================================
import { normalize } from '../utils/message.js';
import { fechaISO, sumarDias } from '../utils/fechas.js';
import { textos } from '../contenido/turnos.js';
import { derivarAPersona } from '../handlers/derivar.js';
import { turnosApi } from './api.js';
import { actualizarPendiente, borrarPendiente } from './pendientes.js';

const MAX_OPCIONES = 6;

/** @param pendiente lo que devolvió buscarPendiente(msg) */
export async function responderRecordatorio(ctx, pendiente) {
  try {
    if (pendiente.paso === 'esperando') return await respuestaAlRecordatorio(ctx, pendiente);
    if (pendiente.paso === 'eligiendo') return await eleccionDeHorario(ctx, pendiente);
  } catch (err) {
    console.error(`❌ Turno ${pendiente.turno.id}: ${err.message}`);
    await derivarAHumano(ctx, pendiente, textos.error());
  }
}

async function respuestaAlRecordatorio(ctx, { numero, turno }) {
  const respuesta = normalize(ctx.texto.trim());

  if (respuesta === '1' || respuesta.includes('confirm')) {
    await turnosApi.confirmar(turno.id);
    borrarPendiente(numero);
    console.log(`📅 ${turno.paciente.nombre} confirmó su turno`);
    return ctx.responder(textos.confirmado(turno));
  }

  if (respuesta === '2') {
    const horarios = await turnosApi.disponibilidad({
      desde: fechaISO(sumarDias(new Date(), 1)),
      profesional: turno.profesional,
    });
    if (!horarios.length) {
      return derivarAHumano(ctx, { numero }, textos.sinDisponibilidad());
    }
    const opciones = horarios.slice(0, MAX_OPCIONES);
    actualizarPendiente(numero, { paso: 'eligiendo', opciones, intentos: 0 });
    return ctx.responder(textos.opciones(opciones));
  }

  if (respuesta === '3' || respuesta.includes('cancel')) {
    await turnosApi.cancelar(turno.id);
    borrarPendiente(numero);
    console.log(`📅 ${turno.paciente.nombre} canceló su turno`);
    return ctx.responder(textos.cancelado());
  }

  return noEntendi(ctx, { numero, turno, paso: 'esperando' });
}

async function eleccionDeHorario(ctx, pendiente) {
  const { numero, turno, opciones } = pendiente;
  const respuesta = ctx.texto.trim();

  if (respuesta === '0') return derivarAHumano(ctx, pendiente, textos.derivado());

  const elegido = opciones[Number(respuesta) - 1];
  if (!elegido) return noEntendi(ctx, pendiente);

  await turnosApi.reprogramar(turno.id, elegido);
  borrarPendiente(numero);
  console.log(`📅 ${turno.paciente.nombre} reprogramó para ${elegido.fecha} ${elegido.hora}`);
  return ctx.responder(textos.reprogramado(elegido));
}

/** Primera vez: le explica de nuevo. Segunda vez: lo pasa a una persona. */
async function noEntendi(ctx, pendiente) {
  const intentos = (pendiente.intentos ?? 0) + 1;
  if (intentos >= 2) return derivarAHumano(ctx, pendiente, textos.derivado());

  actualizarPendiente(pendiente.numero, { intentos });
  return ctx.responder(textos.noEntendi(pendiente.paso));
}

async function derivarAHumano(ctx, { numero }, texto) {
  borrarPendiente(numero);
  await ctx.responder(texto);
  await derivarAPersona(ctx, { interes: 'Recordatorio de turno: necesita ayuda' });
  console.log(`🙋 ${ctx.nombre || numero}: derivado a una persona`);
}
