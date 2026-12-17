// Script para mandar un mensaje a la lista de clientes de data/contacts.json
// Uso: npm run broadcast
import { archivoDatos } from '../config.js';
import { readFile } from 'node:fs/promises';
import { connectToWhatsApp } from '../whatsapp/connection.js';
import { sendBulk } from '../services/sender.js';

const contacts = JSON.parse(await readFile(archivoDatos('contacts.json'), 'utf8'));

await connectToWhatsApp({
  onReady: async (sock) => {
    console.log(`📤 Enviando a ${contacts.length} contactos...`);
    const summary = await sendBulk(sock, contacts, (c) => `Hola ${c.name}! Este es un mensaje de prueba 🙂`);
    console.log('Resumen:', summary);
    process.exit(0);
  },
});
