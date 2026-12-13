// !reset            — reinicia TU chat (para volver a probar desde el saludo)
// !reset 5491112345 — reinicia el chat de ese número
import { reiniciarChat, numerosDe } from '../handlers/modoPrueba.js';

export default {
  name: 'reset',
  description: 'Reiniciar un chat para probar de cero',
  soloAdmin: true,
  async run(ctx) {
    const numero = ctx.args.join('').replace(/\D/g, '');
    const numeros = numero ? [numero] : numerosDe(ctx.msg);
    await reiniciarChat(numeros, ctx.sock);
    await ctx.responder(
      numero
        ? `🔄 Listo, reinicié el chat de ${numero}: el bot lo vuelve a atender desde el saludo.`
        : '🔄 Listo, empezamos de cero. Escribí *hola* cuando quieras.'
    );
  },
};
