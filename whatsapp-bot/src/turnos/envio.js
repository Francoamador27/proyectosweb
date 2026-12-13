// ============================================================
//  Envío automático de recordatorios: todos los días, dentro del
//  horario configurado, manda recordatorio de los turnos de MAÑANA.
// ============================================================
import { config } from '../config.js';
import { getSocket } from '../whatsapp/connection.js';
import { sendText } from '../services/sender.js';
import { textos } from '../contenido/turnos.js';
import { fechaISO, sumarDias, horaActual } from '../utils/fechas.js';
import { turnosApi } from './api.js';
import { yaSeEnvio, registrarEnvio } from './pendientes.js';

const esperar = (seg) => new Promise((r) => setTimeout(r, seg * 1000));
let iniciado = false;
let enviando = false;

/** Se llama cuando el bot se conecta. Arranca el reloj que revisa cada minuto. */
export function iniciarRecordatorios() {
  if (iniciado) return; // onReady se llama en cada reconexión: arrancamos una sola vez
  iniciado = true;

  if (!config.turnosApiUrl) {
    console.log('ℹ️  Recordatorios de turnos desactivados (falta TURNOS_API_URL en el .env)');
    return;
  }
  console.log(`⏰ Recordatorios activos: se envían entre ${config.recordatorioDesde} y ${config.recordatorioHasta}`);

  setInterval(revisar, 60_000);
  revisar();
}

function revisar() {
  const hora = horaActual();
  if (hora < config.recordatorioDesde || hora > config.recordatorioHasta) return; // fuera de horario
  enviarRecordatorios().catch((err) => console.error('❌ Error enviando recordatorios:', err.message));
}

/**
 * Manda los recordatorios de mañana que todavía no se mandaron.
 * Se puede llamar muchas veces: los ya enviados se saltean.
 */
export async function enviarRecordatorios({ sock = getSocket(), pausaSeg = [20, 60] } = {}) {
  if (enviando) return; // ya hay una tanda en curso
  enviando = true;

  try {
    const manana = fechaISO(sumarDias(new Date(), 1));
    const turnos = await turnosApi.delDia(manana);
    const aEnviar = turnos.filter((t) => t.estado === 'pendiente' && !yaSeEnvio(t.id));
    if (!aEnviar.length) return;

    console.log(`📤 Enviando ${aEnviar.length} recordatorios para el ${manana}`);
    for (const [i, turno] of aEnviar.entries()) {
      try {
        await sendText(sock, turno.paciente.telefono, textos.recordatorio(turno));
        registrarEnvio(turno);
        console.log(`   ✅ ${turno.paciente.nombre} (${turno.hora})`);
      } catch (err) {
        console.error(`   ❌ ${turno.paciente.nombre}: ${err.message}`);
      }

      if (i < aEnviar.length - 1) {
        const [min, max] = pausaSeg;
        await esperar(min + Math.random() * (max - min)); // pausa entre mensajes (anti-ban)
      }
    }
  } finally {
    enviando = false;
  }
}
