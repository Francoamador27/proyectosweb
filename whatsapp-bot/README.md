# whatsapp-bot

Bot de WhatsApp hecho con [Baileys](https://github.com/WhiskeySockets/Baileys) (se conecta como WhatsApp Web, sin API oficial).

## Requisitos
- Node.js 20 o superior

## Arrancar
```bash
npm install
cp .env.example .env      # y completá los valores
npm run dev               # se reinicia solo cuando guardás cambios
```
La primera vez aparece un **QR** en la terminal: en el celular andá a *WhatsApp → Dispositivos vinculados → Vincular dispositivo* y escanealo.
La sesión queda guardada en `auth/`, así que la próxima vez no pide QR.

> Si querés desvincular / cambiar de número: borrá la carpeta `auth/` y volvé a arrancar.

## Estructura
```
src/
├── index.js                  # punto de entrada
├── config.js                 # lee el .env
│
├── contenido/                # 📝 LO QUE DICE EL BOT (lo que más vas a editar)
│   ├── respuestas.js         #    respuestas por palabra clave
│   └── flujos.js             #    menús y preguntas paso a paso
│
├── whatsapp/                 # 🔌 CONEXIÓN (casi no se toca)
│   ├── connection.js         #    socket, QR, sesión, reconexión
│   ├── filtros.js            #    qué mensajes se ignoran
│   └── envios.js             #    bloqueo de envíos a grupos + responder()
│
├── handlers/                 # 🧠 LÓGICA
│   ├── messages.js           #    router: decide qué hacer con cada mensaje
│   └── conversation.js       #    motor de menús (recuerda en qué paso está cada cliente)
│
├── commands/                 # un archivo por comando (!ping, !menu...)
├── services/sender.js        # enviar mensajes por iniciativa del bot
├── utils/message.js          # helpers (sacar texto, armar JID...)
└── scripts/broadcast.js      # envío masivo a data/contacts.json
```

## Cómo fluye un mensaje
1. `whatsapp/connection.js` recibe el mensaje.
2. `whatsapp/filtros.js` lo descarta si: es de un grupo/estado/canal, es viejo (anterior al arranque del bot), lo mandó el bot, es una reacción/edición, o ya se procesó.
3. `handlers/messages.js` arma el `ctx` y decide: comando → menú en curso → palabra clave → abrir menú → respuesta por defecto.
4. Se responde con `ctx.responder('texto')` (marca leído + "escribiendo..." + envía).

## Reglas de seguridad
- **Nunca se envía a grupos**: `whatsapp/envios.js` bloquea cualquier `sock.sendMessage` que no vaya a un chat privado, aunque el código lo intente.
- **Solo mensajes nuevos**: no se descarga historial y se ignora todo mensaje anterior al arranque del bot.
- Para ver qué se ignora y por qué: `DEBUG=true` en el `.env`.

## Modo humano (el bot no te pisa)
El bot se calla en un chat cuando:
- **Escribís vos** desde el celular en ese chat → no responde más ahí. Con `PAUSA_HUMANO_HORAS=0` (por defecto) es para siempre; con un número, vuelve a responder pasadas esas horas.
- El cliente elige **"Hablar con una persona"** en el menú.
- El cliente **recibió una propuesta** (`data/propuestas.json` con estado `enviada`) → nunca le responde el bot.

Las pausas se guardan en `data/pausas.json`, así que sobreviven a los reinicios. Para que el bot vuelva a atender un chat: `!reset <numero>`.
Código: `src/handlers/pausas.js`.

## Panel de admin y modo prueba
Desde tu número personal (`ADMIN_NUMBER`) le escribís al bot:

| Comando | Qué hace |
|---|---|
| `!ayuda` | Lista de comandos y modo actual |
| `!cliente` | Probar el bot como cliente (arranca de cero; se apaga solo en 2 hs) |
| `!reset` | Reiniciar tu chat para probar de nuevo desde el saludo |
| `!reset 549...` | Reiniciar el chat de un cliente (sin conversación, pausa ni espera) |
| `!admin` | Volver a modo admin (solo responde comandos) |
| `!esperando` | Clientes esperando a una persona |

En modo admin, si escribís algo que no es comando (ej: "ok" a un aviso), el bot no te trata como cliente.
Los comandos de admin funcionan siempre, aunque el chat esté pausado. Código: `src/handlers/modoPrueba.js`.

## Clientes esperando a una persona
Cuando el bot le pasa un cliente al equipo:
1. Te avisa por WhatsApp en tu chat **"Mensaje para mí"** (o a `ADMIN_NUMBER` si lo completaste), con link `wa.me`.
2. Deja el chat **como no leído** en tu celular.
3. Le pone la etiqueta **"Esperando persona"** (solo WhatsApp Business: creá la etiqueta en la app
   con ese nombre exacto; si ya existía antes de conectar el bot, editala una vez —por ejemplo
   cambiale el color— para que el bot la registre).
4. Si en `AVISO_ESPERA_MINUTOS` nadie le respondió (lunes a viernes, en horario de atención), te recuerda.

Cuando le escribís vos desde el celular, se saca la etiqueta y deja de recordarte.
Escribí **`!esperando`** en tu chat "Mensaje para mí" para ver la lista (ahí el bot solo atiende comandos; tus notas no las toca).
Código: `src/handlers/esperando.js`.

## Recordatorios de turnos
Todos los días, entre `RECORDATORIO_DESDE` y `RECORDATORIO_HASTA`, el bot pide a tu API los turnos
de **mañana** y le manda un recordatorio a cada paciente (con pausas de 20-60s entre mensajes).
El paciente responde 1 (confirma), 2 (elige otro horario libre) o 3 (cancela), y el bot actualiza la API.
Si no entiende dos veces o la API falla, lo deriva a una persona (modo humano).

- Contrato de la API: [docs/API-TURNOS.md](docs/API-TURNOS.md)
- Probar sin API real: `npm run mock-api` en una terminal + `TURNOS_API_URL=http://localhost:3001` en el `.env`
- Código: `src/turnos/` · Textos: `src/contenido/turnos.js`

## Ideas para seguir programando (TODOs)
1. **Comando nuevo**: creá `commands/horario.js` que responda el horario de atención y registralo en `commands/index.js`.
2. **Menú por números**: que el cliente responda `1`, `2`, `3` y el bot conteste distinto. (Pista: un `Map` con el estado de cada `jid`.)
3. **Implementar `sendBulk`** en `services/sender.js` y probarlo con `npm run broadcast` (copiá `data/contacts.example.json` a `data/contacts.json`, primero con tu propio número).
4. **Solo admin**: un comando que solo funcione si el que escribe es `ADMIN_NUMBER`.
5. **Mandar imagen**: `sock.sendMessage(jid, { image: { url: './foto.jpg' }, caption: 'hola' })`.
6. **API HTTP**: levantar un Express con un `POST /send` para mandar mensajes desde otro sistema.

## Cosas a tener en cuenta
- `auth/` contiene la sesión: **no la subas a git ni la compartas**.
- WhatsApp puede banear números que mandan mensajes masivos a gente que no los tiene agendados. Usá un número de prueba y pausas largas.
- En Baileys 7 algunos chats llegan con JID `@lid` (id anónimo) en vez de `@s.whatsapp.net`; si necesitás el número real mirá `msg.key.remoteJidAlt`.

## Deploy en Hostinger (Node.js web app, sin terminal)
1. App Node.js conectada al repo, carpeta `whatsapp-bot`, preset **Express**, Node 22.
2. Variables de entorno: las del `.env`, más:
   - `WEB_CLAVE`: una clave larga. **Sin ella la página no muestra el QR.**
   - `AUTH_DIR` y `DATA_DIR`: rutas fuera de la app (ej: `/home/TU_USUARIO/bot-datos/auth` y `.../data`),
     porque cada deploy borra la carpeta de la app y perderías la sesión y las pausas.
3. Redeploy y entrá a la dirección del sitio: usuario cualquiera, contraseña = `WEB_CLAVE`.
   Ahí ves el estado y el QR para escanear (se actualiza sola cada 5 s).
4. `/salud` responde "ok" sin clave, para chequeos del hosting.

Ojo: Hostinger no garantiza procesos siempre prendidos en estos planes; si se corta seguido, la opción estable es un VPS.

## Deploy en otro servidor
Copiá el proyecto (sin `node_modules`), `npm install --omit=dev`, creá el `.env` y corré `npm start`, idealmente con [pm2](https://pm2.keymetrics.io/) para que quede siempre levantado: `pm2 start src/index.js --name whatsapp-bot`.
Vas a tener que escanear el QR de nuevo en el servidor (o copiar la carpeta `auth/`).
