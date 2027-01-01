"use client";
/**
 * Hero del home: texto a la izquierda y, a la derecha, una notebook y un
 * celular que van mostrando páginas de ejemplo por rubro (ver PLAN-HERO-ANIMADO.md).
 *
 * - Tiene el único <h1> del home.
 * - Todo es HTML/CSS (sin imágenes ni librerías): carga rápido y el texto es indexable.
 * - La rotación la maneja la barrita de progreso del chip activo (animación CSS):
 *   al terminar pasa al rubro siguiente. Al pausarse la animación, se pausa todo.
 * - Con prefers-reduced-motion no hay animaciones ni rotación automática:
 *   se ve el resultado de cada escena y se cambia con los chips.
 */
import { useEffect, useRef, useState } from "react";
import { MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { Link } from "@/lib/router";
import useCont from "../../hooks/useCont";
import WhatsappHref from "../../utils/WhatsappUrl";
import { Celular, Notebook } from "./Dispositivos";
import { DURACION_ESCENA, RUBROS } from "./rubros";
import Inmobiliaria from "./escenas/Inmobiliaria";
import Consultorio from "./escenas/Consultorio";
import Restaurante from "./escenas/Restaurante";
import Tienda from "./escenas/Tienda";
import Estudio from "./escenas/Estudio";
import Presupuestos from "./escenas/Presupuestos";
import "./HeroAnimado.css";

const ESCENAS = {
  inmobiliaria: Inmobiliaria,
  consultorio: Consultorio,
  restaurante: Restaurante,
  tienda: Tienda,
  estudio: Estudio,
  presupuestos: Presupuestos,
};

export default function HeroAnimado() {
  const { contact } = useCont();
  const [activo, setActivo] = useState(0);
  const [hover, setHover] = useState(false);
  const [foco, setFoco] = useState(false); // foco con teclado en los chips
  const [fueraDePantalla, setFueraDePantalla] = useState(false);
  const raiz = useRef(null);
  const chips = useRef(null);

  const rubro = RUBROS[activo];
  const Escena = ESCENAS[rubro.id];
  const pausado = hover || foco || fueraDePantalla;
  const siguiente = () => setActivo((a) => (a + 1) % RUBROS.length);

  // Sin pantalla a la vista no tiene sentido seguir animando
  useEffect(() => {
    const el = raiz.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setFueraDePantalla(!e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // En mobile los chips se deslizan: mantener visible el activo (sin mover la página)
  useEffect(() => {
    const cont = chips.current;
    const chip = cont?.children[activo];
    if (!cont || !chip || cont.scrollWidth <= cont.clientWidth) return;
    cont.scrollTo({ left: chip.offsetLeft - (cont.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
  }, [activo]);

  // Mensaje genérico: el rubro que se está mostrando es solo un ejemplo
  const whatsapp = WhatsappHref({ message: "Hola! Quiero una página web para mi negocio. ¿Me pasan un presupuesto?" });

  return (
    <section
      ref={raiz}
      className={`hz-root relative overflow-hidden bg-cream ${pausado ? "hz-paused" : ""}`}
      aria-labelledby="hero-titulo"
    >
      <div className="container-x grid items-center gap-10 py-10 md:py-14 lg:grid-cols-[1fr_1.12fr] lg:gap-12">
        {/* Texto */}
        <div>
          <span className="eyebrow">
            <MapPin size={13} /> Córdoba · Toda Argentina
          </span>
          <h1
            id="hero-titulo"
            className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-[-0.015em] text-ink sm:text-5xl lg:text-[3.25rem]"
          >
            Diseño de páginas web en Córdoba
          </h1>
          <p className="mt-2 font-display text-2xl font-bold leading-tight text-brand sm:text-3xl lg:text-[2rem]">
            para todo tipo de negocio
          </p>
          <p className="lead mt-4 max-w-xl">
            Hacemos páginas web, tiendas online y sistemas a medida que le traen clientes a tu negocio,
            sea cual sea tu rubro.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <MessageCircle size={18} />
              Pedir presupuesto
            </a>
            <a href={`tel:${contact.phone}`} className="btn-secondary">
              <Phone size={17} />
              Llamar ahora
            </a>
          </div>

          <div className="mt-7 flex items-center gap-3 text-sm">
            <span className="flex" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} className="fill-sun text-sun" />
              ))}
            </span>
            <span>Atención cercana, respuesta en el día</span>
          </div>
        </div>

        {/* Ejemplos animados */}
        <div
          className="min-w-0"
          onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
          onPointerLeave={() => setHover(false)}
        >
          <div className="hz-devices" aria-hidden="true" style={{ "--acc": rubro.acento }}>
            <div className="hz-devices-laptop">
              <Notebook dominio={rubro.dominio}>
                <div key={activo} className="hz-scene">
                  <Escena modo="desktop" />
                </div>
              </Notebook>
            </div>
            <div className="hz-devices-phone">
              <Celular>
                <div key={activo} className="hz-scene">
                  <Escena modo="mobile" />
                </div>
              </Celular>
            </div>
          </div>

          <p className="mt-6 text-center text-xs font-bold uppercase tracking-wider text-subtle lg:text-left">
            Algunos ejemplos de lo que hacemos
          </p>
          <div
            ref={chips}
            role="group"
            aria-label="Ejemplos de páginas web por rubro"
            className="hz-chips"
            onFocus={(e) => setFoco(e.target.matches(":focus-visible"))}
            onBlur={() => setFoco(false)}
          >
            {RUBROS.map((r, i) => (
              <button
                key={r.id}
                type="button"
                aria-pressed={i === activo}
                onClick={() => setActivo(i)}
                className={`hz-chip ${i === activo ? "hz-chip-on" : ""}`}
                style={{ "--acc": r.acento }}
              >
                {r.chip}
                {i === activo && (
                  <span
                    key={activo}
                    className="hz-prog"
                    style={{ "--dur": `${DURACION_ESCENA}s` }}
                    onAnimationEnd={siguiente}
                  />
                )}
              </button>
            ))}
          </div>

          <p className="mt-3 min-h-[3em] text-center text-sm leading-relaxed lg:text-left">
            {rubro.texto}{" "}
            <Link to={rubro.link} className="font-semibold text-sky hover:underline">
              {rubro.linkTexto} →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
