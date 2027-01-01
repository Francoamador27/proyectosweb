// Rubros que muestra el hero animado (ver PLAN-HERO-ANIMADO.md).
// - dominio:  dirección que se ve en la barra del navegador de la notebook
// - texto:    descripción corta que se lee debajo de los chips (texto real para SEO)
// - link:     página interna relacionada; linkTexto es su palabra clave
// - acento:   color principal de la página de ejemplo
export const RUBROS = [
  {
    id: "inmobiliaria",
    dominio: "andespropiedades.com.ar",
    chip: "Inmobiliarias",
    texto: "Catálogo de propiedades con filtros, fichas con fotos y consultas directas por WhatsApp.",
    link: "/servicios/paginas-web-a-medida",
    linkTexto: "Páginas web para inmobiliarias",
    acento: "#0e7490",
  },
  {
    id: "consultorio",
    dominio: "consultoriogomez.com.ar",
    chip: "Consultorios",
    texto: "Turnos online las 24 hs: tus pacientes eligen día y horario, y vos recibís el aviso.",
    link: "/servicios/paginas-web-a-medida",
    linkTexto: "Sistema de turnos para consultorios",
    acento: "#0d9488",
  },
  {
    id: "restaurante",
    dominio: "lacantinadeana.com.ar",
    chip: "Restaurantes",
    texto: "Menú digital con fotos y pedidos que llegan directo a tu WhatsApp.",
    link: "/servicios/paginas-web-a-medida",
    linkTexto: "Menú digital y pedidos online",
    acento: "#c2410c",
  },
  {
    id: "tienda",
    dominio: "urbana.com.ar",
    chip: "Tiendas online",
    texto: "Catálogo, carrito y pagos con Mercado Pago, listos para vender las 24 hs.",
    link: "/servicios/tiendas-online-e-commerce",
    linkTexto: "Creación de tienda online",
    acento: "#7c3aed",
  },
  {
    id: "estudio",
    dominio: "ferreyrayasoc.com.ar",
    chip: "Estudios profesionales",
    texto: "Sitio institucional para abogados, contadores y arquitectos que genera consultas.",
    link: "/servicios/desarrollo-de-sitios-web-corporativos",
    linkTexto: "Desarrollo web para empresas",
    acento: "#1e3a5f",
  },
  {
    id: "presupuestos",
    dominio: "panel.distribuidoraandes.com.ar",
    chip: "Presupuestos por WhatsApp",
    texto: "Armá presupuestos en segundos desde tu catálogo y envialos en PDF por WhatsApp.",
    link: "/servicios/paginas-web-a-medida",
    linkTexto: "Sistema de presupuestos por WhatsApp",
    acento: "#15803d",
  },
];

// Duración de cada escena (segundos). Las animaciones de las escenas terminan
// antes de los 5 s; el resto es pausa para que se lea el resultado.
export const DURACION_ESCENA = 7;
