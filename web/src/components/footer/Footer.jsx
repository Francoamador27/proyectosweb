"use client";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import useCont from "../../hooks/useCont";
import { Link } from "@/lib/router";
import WhatsappHref from "../../utils/WhatsappUrl";
import { SERVICIOS_SEO, servicioHref } from "../../config/serviciosSeo";

const logo = "/img/logo/logo.webp";

const EXPLORAR = [
  { label: "Inicio", to: "/" },
  { label: "Servicios", to: "/servicios" },
  { label: "Portafolio", to: "/portafolio" },
  { label: "Quiénes somos", to: "/quienes-somos" },
  { label: "Marketing digital", to: "/performance-marketing" },
];

// Links a servicios con su palabra clave como texto (SEO interno)
const SERVICIOS = SERVICIOS_SEO.map((s) => ({ label: s.keyword, to: servicioHref(s.slug) }));

const MAS = [
  { label: "Blog", to: "/blog" },
  { label: "Contacto", to: "/contacto" },
  { label: "Trabajá con nosotros", to: "/trabaja-con-nosotros" },
];

// Productos propios: sitios externos, se abren en otra pestaña
const PRODUCTOS = [
  { label: "Dentalcor", to: "https://dentalcoresoftware.com.ar", externo: true },
  { label: "BiTurnos", to: "https://biturnos.proyectoswebsite.com", externo: true },
];

function FooterLinks({ titulo, links }) {
  return (
    <nav aria-label={titulo}>
      <p className="mb-4 font-display text-sm font-bold text-ink">{titulo}</p>
      <ul className="space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.to}>
            {l.externo ? (
              <a href={l.to} target="_blank" rel="noopener" className="transition-colors hover:text-brand">
                {l.label}
              </a>
            ) : (
              <Link to={l.to} className="transition-colors hover:text-brand">{l.label}</Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const { company, contact, social } = useCont();
  const year = new Date().getFullYear();
  const whatsapp = WhatsappHref({ message: "Hola! Quiero que mi negocio aparezca en Google." });
  const whatsappFlotante = WhatsappHref({ message: "Hola! Quiero hacer una consulta." });

  return (
    <footer className="mt-auto">
      {/* Franja CTA */}
      <div className="container-x">
        <div className="relative -mb-16 overflow-hidden rounded-3xl bg-brand px-6 py-10 text-center shadow-lift sm:px-12 sm:text-left">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" aria-hidden="true" />
          <div className="absolute -bottom-20 right-24 h-40 w-40 rounded-full bg-white/5" aria-hidden="true" />
          <div className="relative flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
            <div>
              <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                ¿Tu negocio ya aparece en Google?
              </p>
              <p className="mt-2 text-white/85">Te ayudamos a que te encuentren, te llamen y te escriban.</p>
            </div>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn shrink-0 bg-white text-brand-strong hover:bg-cream"
            >
              <MessageCircle size={18} />
              Hablemos por WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="bg-sand pt-28">
        <div className="container-x grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.3fr_1fr_1.3fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img src={logo} alt="" className="h-10 w-auto" width="48" height="40" />
              <span className="font-display text-xl font-bold text-ink">
                Grupo<span className="text-sky">Bits</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              Webs, Google y marketing digital para negocios que quieren más clientes, explicado simple y sin vueltas.
            </p>
            {(social.facebook || social.instagram) && (
              <div className="mt-5 flex gap-2">
                {social.facebook && (
                  <a href={social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                    className="rounded-full bg-paper p-2.5 text-ink-soft shadow-soft transition-colors hover:text-brand">
                    <FaFacebook />
                  </a>
                )}
                {social.instagram && (
                  <a href={social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                    className="rounded-full bg-paper p-2.5 text-ink-soft shadow-soft transition-colors hover:text-brand">
                    <FaInstagram />
                  </a>
                )}
              </div>
            )}
          </div>

          <FooterLinks titulo="Explorar" links={EXPLORAR} />
          <FooterLinks titulo="Servicios" links={SERVICIOS} />
          <div className="space-y-8">
            <FooterLinks titulo="Más" links={MAS} />
            <FooterLinks titulo="Productos" links={PRODUCTOS} />
          </div>

          <div>
            <p className="mb-4 font-display text-sm font-bold text-ink">Contacto</p>
            <ul className="space-y-3 text-sm">
              {contact.phone && (
                <li>
                  <a href={`tel:${contact.phone}`} className="flex items-start gap-2.5 transition-colors hover:text-brand">
                    <Phone size={17} className="mt-0.5 shrink-0 text-brand" /> {contact.phone}
                  </a>
                </li>
              )}
              {contact.email && (
                <li>
                  <a href={`mailto:${contact.email}`} className="flex items-start gap-2.5 break-all transition-colors hover:text-brand">
                    <Mail size={17} className="mt-0.5 shrink-0 text-brand" /> {contact.email}
                  </a>
                </li>
              )}
              {company.address && (
                <li className="flex items-start gap-2.5">
                  <MapPin size={17} className="mt-0.5 shrink-0 text-brand" /> {company.address}
                </li>
              )}
              {company.business_hours && (
                <li className="flex items-start gap-2.5">
                  <Clock size={17} className="mt-0.5 shrink-0 text-brand" /> {company.business_hours}
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="border-t border-line">
          <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-subtle sm:flex-row">
            <p>© {year} {company.name || "Grupo Bits"}. Todos los derechos reservados.</p>
            <p>Trabajamos con negocios de toda Argentina</p>
          </div>
        </div>
      </div>

      {/* Botón flotante: abre WhatsApp directo, sin ventana de chat intermedia */}
      {contact.whatsapp && (
        <a
          href={whatsappFlotante}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escribinos por WhatsApp"
          className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
        >
          <FaWhatsapp size={30} />
        </a>
      )}
    </footer>
  );
}
