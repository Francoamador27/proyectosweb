// Punto de entrada del bot.
import { connectToWhatsApp, getSocket } from './whatsapp/connection.js';
import { handleMessage } from './handlers/messages.js';
import { iniciarRecordatorios } from './turnos/envio.js';
import { iniciarAvisosDeEspera } from './handlers/esperando.js';
import { iniciarWeb } from './web.js';

console.log('🚀 Iniciando bot de WhatsApp...');
iniciarWeb(); // página con el estado y el QR (y para que el hosting vea la app viva)

await connectToWhatsApp({
  onMessage: handleMessage,
  onReady: () => {
    iniciarRecordatorios();
    iniciarAvisosDeEspera(getSocket);
  },
});
