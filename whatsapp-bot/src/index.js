// Punto de entrada del bot.
import { connectToWhatsApp, getSocket } from './whatsapp/connection.js';
import { handleMessage } from './handlers/messages.js';
import { iniciarRecordatorios } from './turnos/envio.js';
import { iniciarAvisosDeEspera } from './handlers/esperando.js';
import { iniciarWeb } from './web.js';

console.log('🚀 Iniciando bot de WhatsApp...');
iniciarWeb(); // página con el estado y el QR (y para que el hosting vea la app viva)

// Sin "await" suelto: algunos hostings (Hostinger/LiteSpeed) cargan este archivo con require()
// y ahí un await fuera de una función hace fallar el arranque.
connectToWhatsApp({
  onMessage: handleMessage,
  onReady: () => {
    iniciarRecordatorios();
    iniciarAvisosDeEspera(getSocket);
  },
}).catch((err) => console.error('❌ No se pudo conectar a WhatsApp:', err));
