// Notas del blog definidas en código (ver PLAN-SEO-KEYWORDS.md).
// Los textos se pueden editar acá directamente (son HTML).
//
// POSTS_NUEVOS: notas que existen solo en código (no están en la base de datos).
// POSTS_AGREGADOS: HTML que se agrega al final de notas existentes de la API (por slug).

export const POSTS_NUEVOS = [
  {
    "slug": "como-saber-si-tu-wordpress-fue-hackeado",
    "titulo": "Cómo saber si tu WordPress fue hackeado (y qué hacer)",
    "contenido": "<p>Un WordPress hackeado no siempre se nota a simple vista. Muchas veces el sitio parece funcionar normal mientras envía spam, redirige a tus visitas o aparece en Google con textos que nunca escribiste. En esta nota te contamos las señales más comunes y qué hacer si las detectás.</p><h2>7 señales de que tu WordPress fue hackeado</h2><h3>1. Tu sitio redirige a otras páginas</h3><p>Entrás a tu web (o un cliente te avisa) y termina en una página de casinos, farmacias o sorteos. A veces solo pasa desde el celular o solo cuando se llega desde Google, para que el dueño del sitio no lo note.</p><h3>2. Google muestra una advertencia</h3><p>Mensajes como &quot;Este sitio puede estar hackeado&quot; en los resultados de búsqueda o la pantalla roja de Chrome &quot;Sitio engañoso&quot; son señales claras.</p><h3>3. Aparecen páginas que no creaste</h3><p>Buscá en Google <code>site:tudominio.com</code>. Si aparecen páginas en otros idiomas o de productos que no vendés, alguien las creó.</p><h3>4. Hay usuarios administradores desconocidos</h3><p>Entrá a Usuarios en tu panel de WordPress. Un administrador que no reconocés es una alarma.</p><h3>5. El hosting te suspendió o te avisó</h3><p>Los proveedores de hosting detectan malware y suelen suspender la cuenta para proteger al resto de sus clientes.</p><h3>6. El sitio está muy lento o en blanco</h3><p>Un código malicioso puede consumir recursos o romper el sitio.</p><h3>7. Tus clientes reciben spam desde tu dominio</h3><p>Si tu dominio empieza a enviar correos que vos no mandaste, puede haber un script malicioso en el servidor.</p><h2>¿Qué hacer si tu WordPress fue hackeado?</h2><ol><li><strong>No borres todo ni reinstales a ciegas.</strong> Podés perder contenido y no eliminar el problema.</li><li><strong>Cambiá las contraseñas</strong> del panel de WordPress, del hosting y de la base de datos.</li><li><strong>Avisá a tu hosting</strong> y preguntá si tienen un backup anterior al ataque.</li><li><strong>No alcanza con restaurar el backup.</strong> Si no se cierra la vulnerabilidad, el sitio vuelve a infectarse en días.</li><li><strong>Pedí ayuda profesional</strong> para limpiar el malware, reparar el sitio y blindarlo.</li></ol><p>Si estás en esta situación, podemos ayudarte: <a href=\"/servicios/reparar-wordpress-hackeado\">reparamos tu WordPress hackeado</a>, limpiamos el malware y lo protegemos para que no vuelva a pasar.</p><h2>¿Por qué hackean sitios WordPress?</h2><p>La mayoría de los ataques son automáticos: robots que recorren internet buscando sitios con:</p><ul><li>Plugins o temas desactualizados</li><li>Temas o plugins &quot;pro&quot; descargados gratis de sitios no oficiales</li><li>Contraseñas débiles o repetidas</li><li>Usuarios con nombre &quot;admin&quot;</li><li>Hostings sin buenas prácticas de seguridad</li></ul><p>No hace falta que tu sitio sea famoso para que lo ataquen: alcanza con que sea vulnerable.</p><h2>Cómo prevenirlo</h2><ul><li>Mantené WordPress, plugins y temas siempre actualizados</li><li>Usá solo plugins y temas de fuentes oficiales</li><li>Usá contraseñas fuertes y activá la verificación en dos pasos</li><li>Hacé backups automáticos y guardalos fuera del servidor</li><li>Eliminá los plugins que no usás</li></ul><p>Si no tenés tiempo de ocuparte, nuestro servicio de <a href=\"/servicios/soporte-y-mantenimiento-de-paginas-web-wordpress\">mantenimiento WordPress</a> se encarga de actualizaciones, backups y seguridad por vos.</p>",
    "estado": "publicado",
    "categoria_id": 2,
    "categoria": {
      "id": 2,
      "nombre": "Desarrollo Web",
      "slug": "desarrollo-web"
    },
    "autor": {
      "name": "Grupo Bits"
    },
    "imagen": "/img/seo/blog/como-saber-si-tu-wordpress-fue-hackeado.webp",
    "youtube_url": null,
    "publicado_en": "2026-12-19T12:00:00.000000Z",
    "created_at": "2026-12-19T12:00:00.000000Z",
    "updated_at": "2026-12-19T12:00:00.000000Z"
  },
  {
    "slug": "que-incluye-el-mantenimiento-de-una-pagina-web",
    "titulo": "Qué incluye el mantenimiento de una página web (y por qué lo necesitás)",
    "contenido": "<p>Una página web no es algo que se hace una vez y se olvida. Como un auto, necesita mantenimiento para seguir funcionando bien. En esta nota te explicamos qué incluye el mantenimiento de una página web, cada cuánto conviene hacerlo y qué pasa si no se hace.</p><h2>¿Qué es el mantenimiento de una página web?</h2><p>Es el conjunto de tareas que mantienen tu sitio seguro, rápido y funcionando: actualizaciones, copias de seguridad, controles de seguridad y corrección de errores. Es especialmente importante en sitios hechos con WordPress, que dependen de plugins y temas que se actualizan todo el tiempo.</p><h2>Qué incluye un buen mantenimiento</h2><h3>Actualizaciones</h3><p>WordPress, los plugins y el tema reciben actualizaciones frecuentes. Muchas corrigen fallas de seguridad. El mantenimiento incluye aplicarlas <strong>probando que nada se rompa</strong>.</p><h3>Copias de seguridad (backups)</h3><p>Backups periódicos y guardados fuera del servidor. Si algo falla, el sitio se restaura en minutos y no perdés nada.</p><h3>Seguridad</h3><p>Revisión de vulnerabilidades, control de usuarios y accesos, y protección contra ataques.</p><h3>Velocidad</h3><p>Un sitio lento pierde visitas y posiciones en Google. El mantenimiento incluye revisar imágenes, caché y plugins que ralentizan.</p><h3>Monitoreo y soporte</h3><p>Controlar que el sitio esté en línea y tener a alguien que responda si se cae o aparece un error.</p><h3>Cambios menores</h3><p>Actualizar textos, imágenes, precios o datos de contacto.</p><h2>¿Cada cuánto hay que hacer mantenimiento?</h2><ul><li><strong>Actualizaciones de seguridad:</strong> apenas salen</li><li><strong>Actualizaciones generales y backups:</strong> todos los meses como mínimo (semanal en tiendas online)</li><li><strong>Revisión de velocidad y seguridad:</strong> cada tres meses</li></ul><h2>¿Qué pasa si no hacés mantenimiento?</h2><ul><li>El sitio queda expuesto a hackeos</li><li>Un plugin desactualizado puede romper la web de un día para el otro</li><li>La velocidad empeora y bajás en Google</li><li>Si algo falla y no hay backup, podés perder todo el contenido</li></ul><p>Arreglar un sitio roto o hackeado casi siempre cuesta más que mantenerlo.</p><h2>¿Lo hago yo o lo contrato?</h2><p>Si tenés conocimientos técnicos y tiempo, podés hacerlo vos. Pero si actualizar te da miedo, no sabés si tus backups funcionan o preferís dedicarte a tu negocio, conviene delegarlo.</p><p>En Grupo Bits ofrecemos <a href=\"/servicios/soporte-y-mantenimiento-de-paginas-web-wordpress\">mantenimiento WordPress y soporte técnico</a>: nos ocupamos de las actualizaciones, los backups y la seguridad, y te ayudamos cuando algo falla.</p>",
    "estado": "publicado",
    "categoria_id": 2,
    "categoria": {
      "id": 2,
      "nombre": "Desarrollo Web",
      "slug": "desarrollo-web"
    },
    "autor": {
      "name": "Grupo Bits"
    },
    "imagen": "/img/seo/blog/que-incluye-el-mantenimiento-de-una-pagina-web.webp",
    "youtube_url": null,
    "publicado_en": "2026-12-19T12:00:00.000000Z",
    "created_at": "2026-12-19T12:00:00.000000Z",
    "updated_at": "2026-12-19T12:00:00.000000Z"
  },
  {
    "slug": "plugin-a-medida-o-plugin-del-repositorio",
    "titulo": "Plugin a medida o plugin del repositorio: ¿cuál conviene para tu WordPress?",
    "contenido": "<p>Necesitás que tu WordPress haga algo nuevo: un cotizador, una integración con tu sistema, un formulario que llegue a WhatsApp. La primera opción es buscar un plugin en el repositorio. La segunda, encargar un plugin a medida. ¿Cuál conviene? Depende del caso, y en esta nota te ayudamos a decidir.</p><h2>Cuándo usar un plugin del repositorio</h2><p>Los plugins del repositorio oficial de WordPress son una gran opción cuando:</p><ul><li>La necesidad es común (formularios simples, SEO, caché, backups)</li><li>Hay un plugin popular, bien valorado y actualizado seguido</li><li>El plugin hace lo que necesitás sin tener que &quot;forzarlo&quot;</li></ul><p>En esos casos, no tiene sentido desarrollar algo desde cero.</p><h2>Cuándo conviene un plugin a medida</h2><p>Un plugin a medida es la mejor opción cuando:</p><ul><li><strong>Ningún plugin hace exactamente lo que necesitás</strong> y terminás combinando varios</li><li><strong>Tenés que integrar WordPress con un sistema propio</strong> (gestión, stock, CRM, facturación)</li><li><strong>El proceso es único de tu negocio</strong>, como un cotizador con tus reglas de precios</li><li><strong>El sitio se volvió lento</strong> por la cantidad de plugins instalados</li><li><strong>Pagás varias licencias anuales</strong> por funciones que usás a medias</li></ul><h2>Comparación rápida</h2><ul><li><strong>Costo inicial:</strong> el plugin del repositorio es gratis o barato; el plugin a medida requiere una inversión.</li><li><strong>Costo a largo plazo:</strong> el del repositorio puede sumar licencias anuales; el plugin a medida es tuyo.</li><li><strong>Ajuste a tu negocio:</strong> el del repositorio es genérico; el plugin a medida hace exactamente lo que necesitás.</li><li><strong>Velocidad:</strong> el del repositorio trae funciones de más; el plugin a medida carga solo lo necesario.</li><li><strong>Seguridad:</strong> los plugins populares son blanco frecuente de ataques; un plugin a medida tiene menos código expuesto.</li><li><strong>Soporte:</strong> el del repositorio depende de su autor; el plugin a medida lo mantiene quien lo desarrolló.</li></ul><h2>Errores comunes</h2><ul><li>Instalar plugins &quot;pro&quot; descargados gratis de sitios no oficiales: suelen traer malware.</li><li>Modificar el código de un plugin de terceros: se pierde todo en la próxima actualización.</li><li>Acumular plugins que se pisan entre sí y vuelven inestable el sitio.</li></ul><h2>¿Cómo saber qué te conviene?</h2><p>Hacete estas preguntas:</p><ol><li>¿Existe un plugin popular que haga exactamente esto?</li><li>¿Necesito conectarlo con otro sistema?</li><li>¿Cuántos plugins tendría que combinar para lograrlo?</li><li>¿Cuánto pago por año en licencias?</li></ol><p>Si la respuesta a la primera es &quot;no&quot; o la tercera es &quot;más de uno&quot;, probablemente te convenga un plugin a medida.</p><h2>Te ayudamos a decidir</h2><p>Como programador WordPress, primero revisamos si hay una solución existente que te sirva. Si no la hay, <a href=\"/servicios/desarrollo-de-plugins-wordpress\">desarrollamos tu plugin a medida</a>: liviano, seguro y hecho exactamente para tu negocio.</p>",
    "estado": "publicado",
    "categoria_id": 2,
    "categoria": {
      "id": 2,
      "nombre": "Desarrollo Web",
      "slug": "desarrollo-web"
    },
    "autor": {
      "name": "Grupo Bits"
    },
    "imagen": "/img/seo/blog/plugin-a-medida-o-plugin-del-repositorio.webp",
    "youtube_url": null,
    "publicado_en": "2026-12-19T12:00:00.000000Z",
    "created_at": "2026-12-19T12:00:00.000000Z",
    "updated_at": "2026-12-19T12:00:00.000000Z"
  }
];

export const POSTS_AGREGADOS = {
  "cuanto-cuesta-hacer-una-pagina-web-en-argentina-en-2026": "<h2>¿Y si estás en Córdoba?</h2><p>Si buscás páginas web en Córdoba, la ventaja de trabajar con una agencia local es poder reunirte en persona y tener un trato directo. En Grupo Bits somos una <a href=\"/\">agencia de diseño y desarrollo web en Córdoba</a> y trabajamos con negocios de toda Argentina.</p><p>Según lo que necesites, te puede servir:</p><ul><li><p><a href=\"/servicios/desarrollo-de-sitios-web-corporativos\">Desarrollo web para empresas</a>, si buscás un sitio institucional profesional</p></li><li><p><a href=\"/servicios/paginas-web-a-medida\">Páginas web a medida</a>, si necesitás funcionalidades propias</p></li><li><p><a href=\"/servicios/tiendas-online-e-commerce\">Creación de tienda online</a>, si querés vender por internet</p></li></ul><p>Y no te olvides del costo de mantenerla: te lo explicamos en <a href=\"/blog/que-incluye-el-mantenimiento-de-una-pagina-web\">qué incluye el mantenimiento de una página web</a>.</p>"
};
