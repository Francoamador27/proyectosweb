// ============================================================
//  Recordatorios esperando respuesta del paciente.
//  Se guardan en data/recordatorios.json para que sobrevivan a un
//  reinicio del bot (el paciente puede responder horas después).
// ============================================================
import { archivoDatos } from '../config.js';
import { readFileSync, writeFileSync } from 'node:fs';
import { jidToNumber } from '../utils/message.js';
import { fechaISO } from '../utils/fechas.js';

const ARCHIVO = archivoDatos('recordatorios.json');

// { pendientes: { "549...": { turno, paso, opciones, intentos } }, enviados: ["id turno", ...] }
const estado = cargar();

function cargar() {
  try {
    return JSON.parse(readFileSync(ARCHIVO, 'utf8'));
  } catch {
    return { pendientes: {}, enviados: [] };
  }
}
const guardar = () => writeFileSync(ARCHIVO, JSON.stringify(estado, null, 2));
const soloNumeros = (n) => String(n).replace(/\D/g, '');

/** ¿Ya mandamos recordatorio para este turno? (para no repetir si el bot se reinicia) */
export const yaSeEnvio = (turnoId) => estado.enviados.includes(String(turnoId));

export function registrarEnvio(turno) {
  estado.enviados.push(String(turno.id));
  estado.enviados = estado.enviados.slice(-2000); // nos quedamos con los últimos
  estado.pendientes[soloNumeros(turno.paciente.telefono)] = { turno, paso: 'esperando', opciones: [], intentos: 0 };
  guardar();
}

/** Busca si quien escribe tiene un recordatorio esperando respuesta. */
export function buscarPendiente(msg) {
  const numeros = [msg.key.remoteJid, msg.key.remoteJidAlt].filter(Boolean).map(jidToNumber);
  const numero = numeros.find((n) => estado.pendientes[n]);
  if (!numero) return null;

  const pendiente = estado.pendientes[numero];
  if (pendiente.turno.fecha < fechaISO()) {
    // el turno ya pasó: ya no tiene sentido esperar respuesta
    delete estado.pendientes[numero];
    guardar();
    return null;
  }
  return { numero, ...pendiente };
}

export function actualizarPendiente(numero, cambios) {
  Object.assign(estado.pendientes[numero], cambios);
  guardar();
}

export function borrarPendiente(numero) {
  delete estado.pendientes[numero];
  guardar();
}
