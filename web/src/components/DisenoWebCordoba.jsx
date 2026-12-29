"use client";
/**
 * Sección SEO del home: "Agencia de diseño y desarrollo web en Córdoba".
 * El <h1> del home está en el hero (hero/HeroAnimado.jsx); acá va un <h2>.
 * Apunta a las palabras clave del home (diseño web Córdoba, páginas web Córdoba,
 * agencia de diseño/desarrollo web) y enlaza a cada servicio con su palabra clave
 * como texto del link. Ver PLAN-SEO-KEYWORDS.md.
 */
import { ArrowRight, Globe, Wrench } from "lucide-react";
import { Link } from "@/lib/router";
import { SERVICIOS_SEO, servicioHref } from "../config/serviciosSeo";

const GRUPOS = [
  { id: "web", titulo: "Páginas web y tiendas online", icon: Globe },
  { id: "wordpress", titulo: "WordPress: soporte y desarrollo", icon: Wrench },
];

export default function DisenoWebCordoba() {
  return (
    <section className="section bg-cream" aria-labelledby="diseno-web-cordoba-titulo">
      <div className="container-x grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <span className="eyebrow">Diseño web Córdoba</span>
          <h2 id="diseno-web-cordoba-titulo" className="heading-lg mt-4">
            Agencia de diseño y desarrollo web en Córdoba
          </h2>
          <div className="mt-5 space-y-4 leading-relaxed">
            <p className="lead">
              Somos una agencia de desarrollo web con base en Córdoba. Hacemos diseño y desarrollo web para
              empresas, comercios y profesionales que necesitan una página que se vea bien, cargue rápido y,
              sobre todo, les traiga clientes.
            </p>
            <p>
              Nos ocupamos del desarrollo de páginas web de punta a punta: planificamos el contenido, diseñamos
              cada sección pensando en tu cliente, programamos el sitio y lo dejamos preparado para aparecer en
              Google. Si buscás diseño web en Córdoba, te reunimos en persona; si estás en otra provincia,
              trabajamos igual de cerca por videollamada y WhatsApp.
            </p>
            <p>
              Como agencia de diseño web no te dejamos solo después de publicar: también mantenemos sitios
              WordPress, reparamos webs hackeadas y desarrollamos funcionalidades a medida cuando tu negocio
              las necesita.
            </p>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Especialidades">
            {["Páginas web Córdoba", "Diseño web a medida", "Tiendas online", "Soporte WordPress"].map((t) => (
              <li key={t} className="rounded-full bg-paper px-3.5 py-1.5 text-sm font-semibold text-ink shadow-soft">
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-8">
          {GRUPOS.map(({ id, titulo, icon: Icon }) => (
            <div key={id}>
              <h3 className="mb-4 flex items-center gap-2.5 font-display text-lg font-bold">
                <span className="icon-chip">
                  <Icon className="h-5 w-5" />
                </span>
                {titulo}
              </h3>
              <ul className="space-y-3">
                {SERVICIOS_SEO.filter((s) => s.grupo === id).map((s) => (
                  <li key={s.slug}>
                    <Link
                      to={servicioHref(s.slug)}
                      className="ui-card-hover group flex items-center justify-between gap-4 bg-paper px-5 py-4"
                    >
                      <span>
                        <span className="block font-bold text-ink">{s.keyword}</span>
                        <span className="mt-0.5 block text-sm">{s.texto}</span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-brand transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
