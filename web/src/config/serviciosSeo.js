// Links internos a los servicios clave para SEO (ver PLAN-SEO-KEYWORDS.md).
// El texto de cada link es la palabra clave principal de la página destino:
// así Google entiende qué página responde a cada búsqueda.
//
// Ojo: el sitio es un export estático y solo existen los slugs que devuelve la
// API en el build. Si un servicio todavía no está creado en el admin, el link
// da 404: crear el servicio con este slug exacto antes de publicar.
export const SERVICIOS_SEO = [
  {
    slug: "desarrollo-de-sitios-web-corporativos",
    keyword: "Desarrollo web para empresas",
    texto: "Sitios corporativos rápidos, seguros y pensados para conseguir clientes.",
    grupo: "web",
  },
  {
    slug: "paginas-web-a-medida",
    keyword: "Páginas web a medida",
    texto: "Diseño y desarrollo desde cero, sin plantillas, adaptado a tu negocio.",
    grupo: "web",
  },
  {
    slug: "tiendas-online-e-commerce",
    keyword: "Creación de tienda online",
    texto: "Tu tienda lista para vender, con medios de pago y envíos integrados.",
    grupo: "web",
  },
  {
    slug: "soporte-y-mantenimiento-de-paginas-web-wordpress",
    keyword: "Mantenimiento WordPress",
    texto: "Actualizaciones, backups, seguridad y soporte técnico para tu sitio.",
    grupo: "wordpress",
  },
  {
    slug: "reparar-wordpress-hackeado",
    keyword: "WordPress hackeado",
    texto: "Limpiamos, reparamos y blindamos tu sitio para que vuelva a funcionar.",
    grupo: "wordpress",
  },
  {
    slug: "desarrollo-de-plugins-wordpress",
    keyword: "Programador WordPress",
    texto: "Plugins y funcionalidades a medida para tu WordPress.",
    grupo: "wordpress",
  },
];

export const servicioHref = (slug) => `/servicios/${slug}`;
