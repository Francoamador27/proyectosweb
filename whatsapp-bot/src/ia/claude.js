// ============================================================
//  CLAUDE: genera textos con la API de Anthropic.
//  Credenciales: ANTHROPIC_API_KEY en el .env (o `ant auth login` en tu PC).
// ============================================================
import Anthropic from '@anthropic-ai/sdk';
import { negocio, estilo } from '../contenido/propuesta.js';

const client = new Anthropic();
const MODELO = 'claude-opus-5-5';

const instrucciones = `Sos quien redacta los primeros mensajes de WhatsApp de ${negocio.nombre} para posibles clientes.

Sobre el negocio:
${JSON.stringify(negocio, null, 2)}

Cómo escribir:
${estilo}

Respondé SOLO con el texto del mensaje, listo para enviar, sin comillas ni explicaciones.`;

/**
 * Redacta una propuesta personalizada para un lead.
 * @param {{ nombre: string, rubro?: string, notas?: string }} lead
 * @returns {Promise<string>} el texto del mensaje
 */
export async function generarPropuesta(lead) {
  const respuesta = await client.beta.messages.create({
    model: MODELO,
    max_tokens: 16000,
    output_config: { effort: 'medium' },
    // Si el modelo rechaza el pedido, la API reintenta sola con otro modelo
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    system: instrucciones,
    messages: [
      {
        role: 'user',
        content: `Escribí el mensaje para este cliente:\n${JSON.stringify(
          { nombre: lead.nombre, rubro: lead.rubro, notas: lead.notas },
          null,
          2
        )}`,
      },
    ],
  });

  if (respuesta.stop_reason === 'refusal') {
    throw new Error(`Claude no quiso redactar este mensaje (${respuesta.stop_details?.category ?? 'sin motivo'})`);
  }

  const texto = respuesta.content
    .filter((bloque) => bloque.type === 'text')
    .map((bloque) => bloque.text)
    .join('')
    .trim();

  if (!texto) throw new Error('Claude devolvió una respuesta vacía');
  return texto;
}
