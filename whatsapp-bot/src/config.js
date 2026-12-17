// Configuración centralizada. Lee variables de entorno (.env) con valores por defecto.
export const config = {
  authDir: process.env.AUTH_DIR || 'auth',
  prefix: process.env.COMMAND_PREFIX || '!',
  logLevel: process.env.LOG_LEVEL || 'silent',
  adminNumber: process.env.ADMIN_NUMBER || '',
  // true = muestra en consola los mensajes ignorados y por qué
  debug: process.env.DEBUG === 'true',
  // Horas que el bot se calla en un chat después de que escribís vos
  pausaHumanoHoras: Number(process.env.PAUSA_HUMANO_HORAS || 0), // 0 = para siempre

  // --- Recordatorios de turnos (ver docs/API-TURNOS.md) ---
  // --- Esperar a que el cliente termine de escribir (ver handlers/agrupador.js) ---
  // Silencio a esperar después del último mensaje, cuando el bot le hizo una pregunta
  esperaRespuestaSeg: Number(process.env.ESPERA_RESPUESTA_SEG || 15),
  // Silencio a esperar en el resto de los casos (saludo, elegir opción)
  esperaMensajeSeg: Number(process.env.ESPERA_MENSAJE_SEG || 4),
  // Nunca esperar más que esto desde el primer mensaje
  esperaMaximaSeg: Number(process.env.ESPERA_MAXIMA_SEG || 90),

  // --- Clientes esperando a una persona ---
  // Nombre de la etiqueta de WhatsApp Business (creala vos en la app con este nombre)
  etiquetaEsperando: process.env.ETIQUETA_ESPERANDO || 'Esperando persona',
  // Cada cuántos minutos te vuelve a avisar si nadie le respondió
  avisoEsperaMinutos: Number(process.env.AVISO_ESPERA_MINUTOS || 30),
  // Horario de atención (los recordatorios de espera solo salen en este horario, lunes a viernes)
  atencionDesde: process.env.ATENCION_DESDE || '09:00',
  atencionHasta: process.env.ATENCION_HASTA || '19:00',

  turnosApiUrl: process.env.TURNOS_API_URL || '',
  turnosApiKey: process.env.TURNOS_API_KEY || '',
  // Franja horaria en la que se mandan los recordatorios (formato HH:MM)
  recordatorioDesde: process.env.RECORDATORIO_DESDE || '10:00',
  recordatorioHasta: process.env.RECORDATORIO_HASTA || '20:00',
};
