// Lista todos los comandos disponibles.
import { config } from '../config.js';
import { commands } from './index.js';

export default {
  name: 'menu',
  description: 'Muestra los comandos disponibles',
  async run(ctx) {
    const lineas = Object.values(commands)
      .filter((c) => !c.soloAdmin)
      .map(
      (c) => `• *${config.prefix}${c.name}* — ${c.description}`
    );
    await ctx.responder(`📋 *Comandos*\n\n${lineas.join('\n')}`);
  },
};
