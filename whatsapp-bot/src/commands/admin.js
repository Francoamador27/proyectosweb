// !admin — salir del modo cliente.
import { desactivarModoCliente, reiniciarChat, numerosDe } from '../handlers/modoPrueba.js';

export default {
  name: 'admin',
  description: 'Salir del modo cliente',
  soloAdmin: true,
  async run(ctx) {
    desactivarModoCliente(ctx.msg);
    await reiniciarChat(numerosDe(ctx.msg), ctx.sock); // que tu prueba no quede "esperando persona"
    await ctx.responder('🛠️ *Modo admin.* Ya no te atiendo como cliente: acá solo respondo comandos. Escribí *!ayuda* para verlos.');
  },
};
