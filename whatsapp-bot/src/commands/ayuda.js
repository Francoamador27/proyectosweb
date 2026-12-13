// !ayuda — comandos del admin y en qué modo estás.
import { enModoCliente, HORAS_MODO_CLIENTE } from '../handlers/modoPrueba.js';

export default {
  name: 'ayuda',
  description: 'Comandos del admin',
  soloAdmin: true,
  async run(ctx) {
    const modo = enModoCliente(ctx.msg) ? '🧪 cliente (te atiendo como a un cliente)' : '🛠️ admin (solo respondo comandos)';
    await ctx.responder(
      `*Panel del bot*\nModo actual: ${modo}\n\n` +
        '*!esperando* — clientes esperando a una persona\n' +
        `*!cliente* — probar el bot como cliente (se apaga solo en ${HORAS_MODO_CLIENTE} hs)\n` +
        '*!admin* — volver a modo admin\n' +
        '*!reset* — reiniciar tu chat para probar de cero\n' +
        '*!reset 549...* — reiniciar el chat de un cliente\n' +
        '*!ping* — ver si el bot está vivo'
    );
  },
};
