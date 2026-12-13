// ============================================================
//  DATOS DE GRUPO BITS — una sola fuente para todo el bot
//  (menú, respuestas automáticas y propuestas con Claude).
//  Sacado de proyectoswebsite.com. Si cambia algo, cambialo acá.
//
//  "descripcion" es lo que lee el cliente en WhatsApp: escribila
//  como se lo contarías vos en una charla.
//  "incluye" lo usa Claude para armar propuestas.
// ============================================================

export const empresa = {
  nombre: 'Grupo Bits',
  web: 'proyectoswebsite.com',
  email: 'info@proyectoswebsite.com.ar',
  ubicacion: 'Córdoba, Argentina',
  horario: 'de lunes a viernes, de 9 a 19 hs',
};

export const productos = {
  dentalCore: {
    nombre: 'Dental Core',
    web: 'dentalcoresoftware.com.ar',
    para: 'odontólogos y clínicas dentales',
    descripcion:
      'Es el sistema que desarrollamos para consultorios odontológicos. Tenés las fichas de tus pacientes, ' +
      'la historia clínica, el odontograma y la agenda en un solo lugar, y a los pacientes les llega el ' +
      'recordatorio del turno por WhatsApp.',
    incluye: ['Fichas de pacientes e historia clínica', 'Odontograma digital', 'Agenda de turnos y recordatorios por WhatsApp'],
  },
  biturnos: {
    nombre: 'BiTurnos',
    web: 'biturnos.proyectoswebsite.com',
    para: 'clínicas, consultorios, peluquerías, estéticas y cualquier negocio que trabaje con turnos',
    descripcion:
      'Es nuestra agenda online: tus clientes sacan el turno solos, a cualquier hora, y les llega el ' +
      'recordatorio por WhatsApp. Vos lo manejás todo desde el celular o la compu, sin tener que ' +
      'confirmar uno por uno.',
    incluye: ['Agenda de turnos online', 'Notificaciones y recordatorios por WhatsApp', 'Todo organizado desde el celular o la compu'],
  },
};

export const servicios = {
  webCorporativa: {
    nombre: 'Página web para tu empresa',
    descripcion:
      'Diseñamos tu web desde cero, pensada para tu negocio: que se vea bien en el celular, que cargue ' +
      'rápido y que te ayude a conseguir clientes. Y la dejamos lista para que te encuentren en Google.',
    incluye: ['Diseño moderno y adaptable a celulares', 'Optimización para Google (SEO)', 'Formularios de contacto'],
  },
  tiendaOnline: {
    nombre: 'Tienda online',
    descripcion:
      'Armamos tu tienda con WooCommerce, lista para vender: tu catálogo de productos, cobro con los ' +
      'medios de pago que uses y un panel para manejar los pedidos.',
    incluye: ['Catálogo de productos', 'Integración con medios de pago', 'Gestión de pedidos y panel de administración'],
  },
  mantenimiento: {
    nombre: 'Mantenimiento de webs WordPress',
    descripcion:
      'Nos ocupamos de que tu web esté siempre actualizada, segura y funcionando. Si algo se rompe, ' +
      'lo resolvemos nosotros y vos te olvidás.',
    incluye: ['Actualización de WordPress, plugins y temas', 'Monitoreo del sitio', 'Resolución de errores'],
  },
  googleBusiness: {
    nombre: 'Perfil de Empresa en Google',
    descripcion:
      'Te ayudamos a aparecer en Google y en Maps cuando alguien busca lo que hacés. Armamos y ' +
      'optimizamos tu perfil, publicamos novedades y te damos una mano con las reseñas.',
    incluye: ['Creación y configuración del perfil', 'Publicaciones y actualizaciones', 'Gestión de reseñas'],
  },
  campanas: {
    nombre: 'Publicidad online',
    descripcion:
      'Armamos y gestionamos tus campañas en Google, Instagram y Facebook. Vamos siguiendo los ' +
      'resultados y todos los meses te contamos cómo vienen, con números claros.',
    incluye: ['Investigación de palabras clave y audiencias', 'Creación y optimización de anuncios', 'Seguimiento de conversiones y reportes mensuales'],
  },
  bots: {
    nombre: 'Bots de WhatsApp',
    descripcion:
      'Hacemos bots que atienden a tus clientes las 24 horas: responden las preguntas de siempre y, ' +
      'cuando hace falta, te pasan la charla a vos. El asistente con el que estás hablando es uno de ellos 😉',
    incluye: ['Flujos de conversación a medida', 'Respuestas automáticas a preguntas frecuentes', 'Derivación a una persona cuando hace falta'],
  },
  aMedida: {
    nombre: 'Sistemas a medida',
    descripcion:
      'Si hay tareas que hoy hacés a mano o con planillas, desarrollamos un sistema pensado para tu ' +
      'negocio que las haga por vos. Primero entendemos cómo trabajás y después armamos la solución.',
    incluye: ['Análisis de tus procesos', 'Panel administrativo', 'Integración con otros sistemas'],
  },
};
