// Cliente de la API de turnos. El contrato está en docs/API-TURNOS.md
import { config } from '../config.js';

async function pedir(ruta, opciones = {}) {
  const respuesta = await fetch(config.turnosApiUrl + ruta, {
    ...opciones,
    headers: { 'Content-Type': 'application/json', 'x-api-key': config.turnosApiKey },
    signal: AbortSignal.timeout(10_000), // si la API no responde en 10s, error
  });
  if (!respuesta.ok) {
    throw new Error(`API de turnos respondió ${respuesta.status} en ${ruta}: ${await respuesta.text()}`);
  }
  return respuesta.status === 204 ? null : respuesta.json();
}

export const turnosApi = {
  delDia: (fecha) => pedir(`/turnos?fecha=${fecha}`),

  confirmar: (id) => pedir(`/turnos/${id}/confirmar`, { method: 'POST' }),

  cancelar: (id) => pedir(`/turnos/${id}/cancelar`, { method: 'POST' }),

  disponibilidad: ({ desde, dias = 7, profesional }) => {
    const params = new URLSearchParams({ desde, dias });
    if (profesional) params.set('profesional', profesional);
    return pedir(`/disponibilidad?${params}`);
  },

  reprogramar: (id, { fecha, hora }) =>
    pedir(`/turnos/${id}/reprogramar`, { method: 'POST', body: JSON.stringify({ fecha, hora }) }),
};
