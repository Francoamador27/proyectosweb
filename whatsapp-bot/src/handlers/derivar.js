// Pasarle un cliente a una persona del equipo: todo lo que hay que hacer, en un solo lugar.
import { guardarConsulta } from '../services/consultas.js';
import { pausarChat } from './pausas.js';
import { marcarEsperando } from './esperando.js';

export async function derivarAPersona(ctx, datos = {}) {
  await guardarConsulta(datos, ctx); // guarda en data/consultas.json y avisa al admin
  pausarChat(ctx.msg); // el bot deja de responder en ese chat
  await marcarEsperando(ctx, datos); // no leído + etiqueta + recordatorio si nadie responde
}
