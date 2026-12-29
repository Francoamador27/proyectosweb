// Rubros que muestra el hero animado (ver PLAN-HERO-ANIMADO.md).
// - dominio:  dirección que se ve en la barra del navegador de la notebook
// - para:     completa la frase "Diseño de páginas web en Córdoba para ___"
// - texto:    descripción corta que se lee debajo de los chips (texto real para SEO)
// - link:     página interna relacionada; linkTexto es su palabra clave
// - acento:   color principal de la página de ejemplo
// - mensaje:  texto que se precarga en WhatsApp al pedir presupuesto
export const RUBROS = [
  {
    id: "inmobiliaria",
    dominio: "andespropiedades.com.ar",
    chip: "Inmobiliarias",
    para: "inmobiliarias",
    texto: "Catálogo de propiedades con filtros, fichas con fotos y consultas directas por WhatsApp.",
    link: "/servicios/paginas-web-a-medida",
    linkTexto: "Páginas web para inmobiliarias",
    acento: "#0e7490",
    mensaje: "Hola! Quiero una página web para mi inmobiliaria. ¿Me pasan un presupuesto?",
  },
  {
    id: "consultorio",
    dominio: "consultoriogomez.com.ar",
    chip: "Consultorios",
    para: "consultorios",
    texto: "Turnos online las 24 hs: tus pacientes eligen día y horario, y vos recibís el aviso.",
    link: "/servicios/paginas-web-a-medida",
    linkTexto: "Sistema de turnos para consultorios",
    acento: "#0d9488",
    mensaje: "Hola! Quiero una página web con turnos online para mi consultorio. ¿Me pasan un presupuesto?",
  },
  {
    id: "restaurante",
    dominio: "lacantinadeana.com.ar",
    chip: "Restaurantes",
    para: "restaurantes",
    texto: "Menú digital con fotos y pedidos que llegan directo a tu WhatsApp.",
    link: "/servicios/paginas-web-a-medida",
    linkTexto: "Menú digital y pedidos online",
    acento: "#c2410c",
    mensaje: "Hola! Quiero un menú digital con pedidos por WhatsApp para mi restaurante. ¿Me pasan un presupuesto?",
  },
  {
    id: "tienda",
    dominio: "urbana.com.ar",
    chip: "Tiendas online",
    para: "tiendas online",
    texto: "Catálogo, carrito y pagos con Mercado Pago, listos para vender las 24 hs.",
    link: "/servicios/tiendas-online-e-commerce",
    linkTexto: "Creación de tienda online",
    acento: "#7c3aed",
    mensaje: "Hola! Quiero una tienda online para mi negocio. ¿Me pasan un presupuesto?",
  },
  {
    id: "estudio",
    dominio: "ferreyrayasoc.com.ar",
    chip: "Estudios profesionales",
    para: "estudios profesionales",
    texto: "Sitio institucional para abogados, contadores y arquitectos que genera consultas.",
    link: "/servicios/desarrollo-de-sitios-web-corporativos",
    linkTexto: "Desarrollo web para empresas",
    acento: "#1e3a5f",
    mensaje: "Hola! Quiero una página web para mi estudio. ¿Me pasan un presupuesto?",
  },
  {
    id: "presupuestos",
    dominio: "panel.distribuidoraandes.com.ar",
    chip: "Presupuestos por WhatsApp",
    para: "empresas que venden",
    texto: "Armá presupuestos en segundos desde tu catálogo y envialos en PDF por WhatsApp.",
    link: "/servicios/paginas-web-a-medida",
    linkTexto: "Sistema de presupuestos por WhatsApp",
    acento: "#15803d",
    mensaje: "Hola! Quiero un sistema para armar y enviar presupuestos por WhatsApp. ¿Me pasan más info?",
  },
];

// Duración de cada escena (segundos). Las animaciones de las escenas terminan
// antes de los 5 s; el resto es pausa para que se lea el resultado.
export const DURACION_ESCENA = 7;
