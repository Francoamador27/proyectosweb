// Punto de entrada del bot.
import { connectToWhatsApp, getSocket } from './whatsapp/connection.js';
import { handleMessage } from './handlers/messages.js';
import { iniciarRecordatorios } from './turnos/envio.js';
import { iniciarAvisosDeEspera } from './handlers/esperando.js';

console.log('🚀 Iniciando bot de WhatsApp...');

await connectToWhatsApp({
  onMessage: handleMessage,
  onReady: () => {
    iniciarRecordatorios();
    iniciarAvisosDeEspera(getSocket);
  },
});
