"use client";
/** Home: productos propios de Grupo Bits (software listo para usar). */
import { ArrowUpRight, Stethoscope, CalendarClock, Check } from "lucide-react";

const PRODUCTOS = [
  {
    nombre: "Dental Core Software",
    url: "https://dentalcoresoftware.com.ar",
    dominio: "dentalcoresoftware.com.ar",
    icon: Stethoscope,
    para: "Para odontólogos y clínicas dentales",
    texto:
      "El sistema de gestión para el consultorio odontológico: pacientes, historia clínica y agenda, todo ordenado en un solo lugar.",
    puntos: [
      "Fichas de pacientes e historia clínica",
      "Odontograma digital",
      "Agenda de turnos y recordatorios por WhatsApp",
    ],
    color: "sky",
  },
  {
    nombre: "BiTurnos",
    url: "https://biturnos.proyectoswebsite.com",
    dominio: "biturnos.proyectoswebsite.com",
    icon: CalendarClock,
    para: "Para cualquier negocio o emprendimiento que trabaje con turnos",
    texto:
      "Tu agenda online: tus clientes reservan solos y vos te olvidás de confirmar uno por uno. Ideal para peluquerías, estéticas, profesionales y más.",
    puntos: [
      "Agenda de turnos online",
      "Notificaciones y recordatorios por WhatsApp",
      "Todo bien organizado, desde el celular o la compu",
    ],
    color: "brand",
  },
];

const ESTILOS = {
  sky: { chip: "bg-sky-soft text-sky", check: "text-sky", link: "text-sky" },
  brand: { chip: "bg-brand-soft text-brand", check: "text-brand", link: "text-brand" },
};

export default function Productos() {
  return (
    <section id="productos" className="section bg-sand" aria-labelledby="productos-titulo">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Nuestros productos</span>
          <h2 id="productos-titulo" className="heading-lg mt-4">
            Además, sistemas listos para usar
          </h2>
          <p className="lead mt-4">
            Desde Grupo Bits también desarrollamos nuestro propio software, para que tu negocio
            tenga la agenda, los turnos y los avisos por WhatsApp bien armaditos.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {PRODUCTOS.map(({ nombre, url, dominio, icon: Icon, para, texto, puntos, color }) => {
            const e = ESTILOS[color];
            return (
              <article key={nombre} className="ui-card-hover flex flex-col p-7 sm:p-8">
                <div className="flex items-center gap-4">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${e.chip}`}>
                    <Icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{nombre}</h3>
                    <p className="text-sm text-subtle">{para}</p>
                  </div>
                </div>

                <p className="mt-5 leading-relaxed">{texto}</p>

                <ul className="mt-5 space-y-2.5">
                  {puntos.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm">
                      <Check size={18} className={`mt-0.5 shrink-0 ${e.check}`} />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={url}
                  target="_blank"
                  rel="noopener"
                  className={`mt-auto inline-flex items-center gap-1.5 pt-7 font-bold hover:underline ${e.link}`}
                >
                  {dominio}
                  <ArrowUpRight size={18} />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
