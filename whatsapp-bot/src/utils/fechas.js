// Helpers de fechas. Usan la zona horaria del proceso: poné TZ en el .env
// (si el servidor está en UTC, sin esto los recordatorios salen a cualquier hora).

/** Date -> "2026-12-14" */
export function fechaISO(fecha = new Date()) {
  const dosDigitos = (n) => String(n).padStart(2, '0');
  return `${fecha.getFullYear()}-${dosDigitos(fecha.getMonth() + 1)}-${dosDigitos(fecha.getDate())}`;
}

export function sumarDias(fecha, dias) {
  const nueva = new Date(fecha);
  nueva.setDate(nueva.getDate() + dias);
  return nueva;
}

/** Date -> "16:30" */
export const horaActual = (fecha = new Date()) => fecha.toTimeString().slice(0, 5);

/** "2026-12-14" -> "lunes 14/12" */
export function fechaLinda(iso) {
  const [anio, mes, dia] = iso.split('-').map(Number);
  const fecha = new Date(anio, mes - 1, dia);
  const diaSemana = fecha.toLocaleDateString('es-AR', { weekday: 'long' });
  return `${diaSemana} ${String(dia).padStart(2, '0')}/${String(mes).padStart(2, '0')}`;
}
