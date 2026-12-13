// "Hacer algo como mucho una vez cada X horas" (por chat).
// Lo usamos para no repetir el "no te entendí" ni el aviso de modo admin.
import { jidToNumber } from '../utils/message.js';

const ultimas = new Map(); // "tipo:jid" -> { cuando, numero }

/** true si TODAVÍA NO se hizo en las últimas `horas` (y lo registra). */
export function unaVezCada(tipo, jid, horas) {
  const clave = `${tipo}:${jid}`;
  const ultima = ultimas.get(clave);
  if (ultima && Date.now() - ultima.cuando < horas * 3_600_000) return false;
  ultimas.set(clave, { cuando: Date.now(), numero: jidToNumber(jid) });
  return true;
}

/** Olvida todo lo registrado de esos números (lo usa !reset). */
export function olvidarUnaVez(numeros) {
  for (const [clave, { numero }] of ultimas) {
    if (numeros.includes(numero)) ultimas.delete(clave);
  }
}
