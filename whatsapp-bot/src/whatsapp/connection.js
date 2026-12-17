// Se encarga de: crear el socket, guardar la sesión, mostrar el QR y reconectar.
import {
  makeWASocket,
  useMultiFileAuthState,
  fetchLatestBaileysVersion,
  DisconnectReason,
  Browsers,
  isJidBroadcast,
  isJidNewsletter,
} from 'baileys';
import pino from 'pino';
import qrcode from 'qrcode-terminal';
import { rmSync } from 'node:fs';
import { cambiarEstado } from './estado.js';
import { config } from '../config.js';
import { motivoParaIgnorar } from './filtros.js';
import { protegerEnvios } from './envios.js';
import { registrarMensajePropio } from '../handlers/pausas.js';
import { escucharEtiquetas } from '../handlers/esperando.js';
import { clienteEscribiendo } from '../handlers/agrupador.js';
import { registrarYo, esChatConmigo } from './yo.js';
import { fueEnviadoPorBot } from './envios.js';
import { esNuevo } from './filtros.js';
import { getText } from '../utils/message.js';

const logger = pino({ level: config.logLevel });

// Guardamos el socket actual para poder usarlo desde otros módulos (ej: services/sender.js)
let currentSock = null;
export const getSocket = () => currentSock;

/**
 * Conecta a WhatsApp.
 * @param {object} opts
 * @param {(sock, msg) => Promise<void>} [opts.onMessage] - se llama por cada mensaje nuevo
 * @param {(sock) => void} [opts.onReady] - se llama cuando la conexión queda abierta
 */
export async function connectToWhatsApp({ onMessage, onReady } = {}) {
  // Guarda/lee las credenciales en la carpeta auth/ (así no escaneás el QR cada vez)
  const { state, saveCreds } = await useMultiFileAuthState(config.authDir);
  const { version } = await fetchLatestBaileysVersion();

  const sock = makeWASocket({
    version,
    auth: state,
    logger,
    browser: Browsers.ubuntu('Chrome'),

    // No descargar el historial de chats: solo nos interesan mensajes nuevos
    syncFullHistory: false,
    shouldSyncHistoryMessage: () => false,
    // Ni siquiera procesar estados, listas de difusión ni canales
    shouldIgnoreJid: (jid) => isJidBroadcast(jid) || isJidNewsletter(jid),
    // No aparecer "en línea" siempre (así tu celular sigue recibiendo notificaciones)
    markOnlineOnConnect: false,
  });
  protegerEnvios(sock); // bloquea cualquier envío a grupos/estados/canales
  currentSock = sock;

  // Cada vez que cambian las credenciales hay que guardarlas
  sock.ev.on('creds.update', saveCreds);
  escucharEtiquetas(sock); // para encontrar la etiqueta "Esperando persona"

  // "Escribiendo..." del cliente: el bot espera a que termine antes de responder
  sock.ev.on('presence.update', ({ id, presences }) => {
    if (Object.values(presences ?? {}).some((p) => p.lastKnownPresence === 'composing')) clienteEscribiendo(id);
  });

  sock.ev.on('connection.update', (update) => {
    const { connection, lastDisconnect, qr } = update;

    if (qr) {
      cambiarEstado('esperando-qr', { qr });
      console.log('📱 Escaneá este QR con WhatsApp (Dispositivos vinculados), acá o en la página del bot:');
      qrcode.generate(qr, { small: true });
    }

    if (connection === 'open') {
      registrarYo(sock.user);
      cambiarEstado('conectado', { numero: sock.user?.id?.split(':')[0] ?? null });
      console.log('✅ Conectado a WhatsApp como', sock.user?.id);
      onReady?.(sock);
    }

    if (connection === 'close') {
      const statusCode = lastDisconnect?.error?.output?.statusCode;
      const loggedOut = statusCode === DisconnectReason.loggedOut;

      if (loggedOut) {
        // La sesión ya no sirve: la borramos y pedimos un QR nuevo (se ve en la página del bot)
        console.log('❌ Sesión cerrada desde el teléfono. Borro la sesión vieja y genero un QR nuevo...');
        rmSync(config.authDir, { recursive: true, force: true });
        cambiarEstado('reconectando');
        connectToWhatsApp({ onMessage, onReady });
        return;
      }

      cambiarEstado('reconectando');
      console.log(`🔄 Conexión cerrada (código ${statusCode}). Reconectando...`);
      connectToWhatsApp({ onMessage, onReady });
    }
  });

  sock.ev.on('messages.upsert', async ({ messages, type }) => {
    for (const msg of messages) {
      if (msg.key.fromMe) {
        // Tu chat "Mensaje para mí": solo atendemos comandos (ej: !esperando), tus notas no se tocan
        if (esChatConmigo(msg)) {
          const esComando = getText(msg).startsWith(config.prefix);
          if (esComando && esNuevo(msg) && !fueEnviadoPorBot(msg.key.id) && onMessage) {
            await onMessage(sock, msg).catch((err) => console.error('Error en comando:', err));
          }
          continue;
        }
        // Mensajes a clientes: si los escribiste vos, se pausa el bot en ese chat
        await registrarMensajePropio(msg, sock);
        continue;
      }

      // "notify" = mensajes nuevos en tiempo real (no historial)
      if (type !== 'notify' || !onMessage) continue;

      const motivo = motivoParaIgnorar(msg);
      if (motivo) {
        if (config.debug) console.log(`🙈 Ignorado: ${motivo}`);
        continue;
      }

      try {
        await onMessage(sock, msg);
      } catch (err) {
        console.error('Error manejando mensaje:', err);
      }
    }
  });

  return sock;
}
