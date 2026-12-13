// !cliente — probá el bot como si fueras un cliente (desde tu número de admin).
import { activarModoCliente, reiniciarChat, numerosDe, HORAS_MODO_CLIENTE } from '../handlers/modoPrueba.js';

export default {
  name: 'cliente',
  description: 'Probar el bot como si fueras un cliente',
  soloAdmin: true,
  async run(ctx) {
    if (ctx.msg.key.fromMe) {
      // Desde "Mensaje para mí" no se puede: el bot no puede hablar con su propio número
      return ctx.responder('Para probar como cliente, mandá *!cliente* desde tu número personal (ADMIN_NUMBER) al número del bot.');
    }
    await reiniciarChat(numerosDe(ctx.msg), ctx.sock); // arrancás de cero
    activarModoCliente(ctx.msg);
    await ctx.responder(
      '🧪 *Modo cliente activado*\n\n' +
        'Ahora te atiendo como a cualquier cliente. Escribí *hola* para empezar.\n\n' +
        '• *!reset* — volver a empezar de cero\n' +
        '• *!admin* — salir del modo cliente\n\n' +
        `Se desactiva solo en ${HORAS_MODO_CLIENTE} horas.`
    );
  },
};
