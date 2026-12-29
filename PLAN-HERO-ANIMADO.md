# Plan: Hero animado con ejemplos por rubro

Reemplazar el slider del hero del home (imágenes/videos cargados desde el admin)
por una escena animada hecha en código que muestra ejemplos de páginas web por
rubro, en una notebook y un celular.

Archivo actual: `web/src/components/FeatureSection.jsx`

---

## 1. Qué cambia

- **Se va:** Swiper, imágenes/YouTube del slider y el pedido a `/api/sliders` en el home.
- **Queda a la izquierda (texto):** eyebrow, título, descripción, botones
  "Pedir presupuesto" (WhatsApp) y "Llamar ahora", y las estrellas.
- **Nuevo a la derecha:** una notebook y un celular superpuestos mostrando la
  misma página de ejemplo (versión escritorio en la notebook, versión mobile en
  el celular), que van rotando por rubro.

## 2. Escenas (≈5 s cada una)

Cada escena es una mini página dibujada con HTML/CSS (no imágenes) con una
micro-animación que muestra para qué sirve ese sitio:

| Rubro | Qué se ve | Animación |
|---|---|---|
| Inmobiliaria | Buscador + grilla de propiedades con precio | Se aplica un filtro y entran las cards |
| Consultorio | Sistema de reservas con calendario | Se elige día y horario → "Turno confirmado ✓" |
| Restaurante | Menú digital | Se agrega un plato → "Pedir por WhatsApp" |
| Tienda online | Catálogo de productos | "Agregar al carrito" → el contador sube |
| Estudio profesional (abogados, contadores) | Landing institucional | Scroll suave hasta un formulario de contacto |
| Sistema de presupuestos por WhatsApp (empresas que venden: distribuidoras, mayoristas, vendedores) | Panel del vendedor: elige cliente, agrega productos de su catálogo con precio y cantidad | El total se calcula solo → se arma el presupuesto en PDF → botón "Enviar por WhatsApp" → aparece el chat con el PDF enviado ✓ |

Junto al título, un texto sincronizado con la escena:
**"Páginas web para _inmobiliarias_"**, donde la palabra resaltada cambia con una transición.

## 3. Interacción (que sea intuitivo)

- Fila de **chips por rubro** (Inmobiliarias · Consultorios · Restaurantes…).
  El chip activo muestra una barrita de progreso y al tocar uno se salta a esa escena.
- Se pausa al pasar el mouse por encima o con foco del teclado.
- `prefers-reduced-motion`: se muestra la escena quieta, sin animación.
- Accesible: los chips son botones/links reales y las escenas son decorativas
  (`aria-hidden`), con su texto equivalente en el HTML.

## 4. Desktop y mobile

- **Desktop:** dos columnas, texto a la izquierda y notebook + celular a la derecha.
- **Mobile:** primero el texto y después **solo el celular**, más grande (la
  notebook queda ilegible en pantalla chica). Chips con scroll horizontal.
- Medidas fijas para el mockup (aspect-ratio) → sin saltos de layout (CLS = 0).

## 5. SEO

1. **Texto real en el HTML estático:** los rubros y los textos de las escenas
   salen en el build de Next (`output: "export"`), así que Google los lee.
2. **Links internos:** cada chip o escena enlaza a una página relacionada
   ("Ver páginas web para inmobiliarias →").
3. **Velocidad / Core Web Vitals:** sin Swiper, sin imágenes pesadas y sin el
   iframe de YouTube, el hero carga mucho más rápido (mejor LCP).
4. **Opcional, el que más suma:** una landing por rubro, por ejemplo
   `/paginas-web-para-inmobiliarias`, `/sistema-de-turnos-para-consultorios`
   o `/sistema-de-presupuestos-por-whatsapp`.
   Son búsquedas long-tail con menos competencia, y el hero sería la puerta
   de entrada a esas páginas.

## 6. Técnico

```
web/src/components/hero/
  HeroAnimado.jsx        // layout, texto, chips, rotación y pausa
  rubros.js              // datos: nombre, frase, link, colores de cada escena
  Dispositivos.jsx       // marco de notebook y celular
  escenas/
    Inmobiliaria.jsx
    Consultorio.jsx
    Restaurante.jsx
    Tienda.jsx
    Estudio.jsx
    Presupuestos.jsx
  HeroAnimado.css        // keyframes de las animaciones
```

- No se agregan librerías nuevas: solo React y CSS.
- `Inicio.jsx` usa `HeroAnimado` en lugar de `FeatureSection`.
- En `app/page.jsx` se saca `KEYS.sliders` del prefetch.
- La sección de sliders del admin y el backend **no se tocan** (quedan sin uso).
- Colores y tipografías del tema actual (`globals.css`: brand, sky, sun, cream).

## 7. Decisiones (29-12-2026)

1. **Texto de la izquierda:** fijo en el código.
2. **Rubros:** los 6 de la tabla.
3. **H1:** pasa al hero ("Diseño de páginas web en Córdoba"); el de
   `DisenoWebCordoba.jsx` queda como H2.

## 8. Pasos

1. Definir los puntos de la sección 7.
2. Armar `HeroAnimado` con una escena (Inmobiliaria) y revisarla en `npm run dev`.
3. Sumar el resto de las escenas y los chips.
4. Ajustar mobile, reduced-motion y accesibilidad.
5. Medir con Lighthouse antes y después.
6. Push → deploy en Cloudflare Pages.
7. (Opcional) Landings por rubro.
