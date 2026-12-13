// !esperando — lista los clientes que esperan a una persona.
// Escribilo en tu chat "Mensaje para mí" (o desde ADMIN_NUMBER si usás otro celular).
import { listaEsperando, minutosEsperando } from '../handlers/esperando.js';

export default {
  name: 'esperando',
  description: 'Clientes esperando a una persona',
  soloAdmin: true, // no aparece en !menu
  async run(ctx) {
    const lista = listaEsperando();
    if (!lista.length) return ctx.responder('🎉 No hay nadie esperando.');

    const lineas = lista.map(
      (c, i) =>
        `${i + 1}. *${c.nombre || 'Sin nombre'}* — hace ${minutosEsperando(c)} min\n` +
        `   ${c.interes || '-'}\n   wa.me/${c.numero}`
    );
    await ctx.responder(`⏳ *Esperando a una persona (${lista.length})*\n\n${lineas.join('\n\n')}`);
  },
};
