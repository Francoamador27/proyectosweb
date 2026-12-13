// ============================================================
//  PROPUESTAS COMERCIALES: lo que Claude necesita saber de tu negocio.
//  Los datos salen de negocio.js. Claude no inventa: si algo no está
//  ahí, no lo va a ofrecer.
// ============================================================
import { empresa, productos, servicios } from './negocio.js';

export const negocio = {
  ...empresa,
  queHacemos: 'Desarrollo web, software y marketing digital para negocios y emprendedores.',
  productosPropios: Object.values(productos),
  servicios: Object.values(servicios).map(({ nombre, descripcion }) => ({ nombre, descripcion })),
  precios: 'No hay precios fijos: cada proyecto se cotiza sin compromiso. No menciones montos.',
  firma: 'el equipo de Grupo Bits',
};

// Cómo querés que escriba. Ajustalo hasta que te gusten los borradores.
export const estilo = `
- Español rioplatense, tono cercano y profesional. Tuteo ("vos").
- Formato WhatsApp: corto (máximo 120 palabras), párrafos de 1-2 líneas, *negrita* solo si suma, 1 o 2 emojis como mucho.
- Personalizá usando los datos del cliente: elegí UNO o DOS servicios/productos que tengan sentido para su rubro
  (ej: odontólogo → Dental Core; peluquería o consultorio → BiTurnos; negocio sin web → página web o Perfil de Google).
- Ofrecé solo lo que está en la lista. No inventes precios, plazos, clientes ni resultados.
- Terminá con una pregunta simple para que responda (ej: "¿Te paso más info?").
- Última línea, siempre: "Si no te interesa, respondé BAJA y no te escribimos más."
`;
