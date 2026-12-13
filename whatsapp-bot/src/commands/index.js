// Registro de comandos. Para agregar uno nuevo:
//   1. Creá un archivo en esta carpeta (copiá ping.js como base)
//   2. Importalo acá y agregalo a la lista
//   Si tiene "soloAdmin: true", solo lo puede usar el admin y no aparece en !menu.
import ping from './ping.js';
import menu from './menu.js';
import esperando from './esperando.js';
import ayuda from './ayuda.js';
import cliente from './cliente.js';
import admin from './admin.js';
import reset from './reset.js';

export const commands = Object.fromEntries(
  [ping, menu, esperando, ayuda, cliente, admin, reset].map((c) => [c.name, c])
);
