// Comando de ejemplo: responde "pong" citando el mensaje original.
// Cada comando recibe "ctx": { texto, nombre, jid, args, responder, sock, msg }
export default {
  name: 'ping',
  description: 'Prueba que el bot esté vivo',
  async run(ctx) {
    await ctx.responder('🏓 pong', { citar: true });
  },
};
