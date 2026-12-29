import { BedDouble, Building2, Home, MapPin, MessageCircle, Menu, Search, Trees } from "lucide-react";
import { Foto, In, Pop, Scroll, StatusBar, Tap } from "./ui";

const PROPIEDADES = [
  { precio: "USD 185.000", tipo: "Casa · 3 dorm · 2 baños", zona: "Villa Belgrano", foto: ["#7dd3fc", "#0e7490"], icon: Home },
  { precio: "USD 98.500", tipo: "Depto · 2 dorm · balcón", zona: "Nueva Córdoba", foto: ["#a5b4fc", "#4338ca"], icon: Building2 },
  { precio: "USD 240.000", tipo: "Casa · 4 dorm · pileta", zona: "Valle Escondido", foto: ["#86efac", "#15803d"], icon: Trees },
];

const Logo = () => (
  <span className="hz-logo">
    <span className="hz-logo-mark" /> Andes Propiedades
  </span>
);

function Desktop() {
  return (
    <div className="hz-site">
      <nav className="hz-nav">
        <Logo />
        <span className="hz-nav-links">
          <span>Comprar</span><span>Alquilar</span><span>Tasaciones</span><span>Contacto</span>
        </span>
        <span className="hz-btn hz-btn-sm">WhatsApp</span>
      </nav>

      <header className="hz-inmo-hero">
        <p className="hz-h1 hz-white">Encontrá tu próximo hogar en Córdoba</p>
        <div className="hz-inmo-search">
          <span><small>Operación</small>Venta</span>
          <span><small>Tipo</small>Casa</span>
          <span><small>Zona</small>Córdoba</span>
          <span className="hz-btn relative">
            <Search size="1em" /> Buscar
            <Tap at={1} fx="-6em" fy="5em" />
          </span>
        </div>
      </header>

      <div className="hz-pad">
        <In at={1.4} className="hz-muted">128 propiedades en venta</In>
        <div className="hz-grid3">
          {PROPIEDADES.map((p, i) => (
            <In key={p.precio} at={1.6 + i * 0.2} className="hz-card">
              <Foto desde={p.foto[0]} hasta={p.foto[1]} icon={p.icon} className="h-[6.5em]" />
              <div className="hz-card-body">
                <b className="hz-price">{p.precio}</b>
                <span>{p.tipo}</span>
                <span className="hz-muted"><MapPin size="1em" /> {p.zona}</span>
                {i === 0 && (
                  <span className="hz-link relative">
                    Consultar →
                    <Tap at={2.9} fx="5em" fy="4em" />
                  </span>
                )}
              </div>
            </In>
          ))}
        </div>
      </div>

      <Pop at={3.4} className="hz-toast hz-toast-wa">
        <MessageCircle size="1.3em" />
        <span><b>¿Te interesa esta casa?</b><br />Te respondemos por WhatsApp</span>
      </Pop>
    </div>
  );
}

function Mobile() {
  return (
    <div className="hz-site">
      <StatusBar />
      <nav className="hz-nav">
        <Logo />
        <Menu size="1.4em" />
      </nav>
      <div className="hz-viewport">
        <Scroll at={2.7} y="-11em">
          <div className="hz-pad">
            <p className="hz-h1">Encontrá tu próximo hogar</p>
            <div className="hz-inmo-pill relative">
              <Search size="1em" /> Casas en Córdoba
              <Tap at={1} modo="mobile" />
            </div>
            {PROPIEDADES.map((p, i) => (
              <In key={p.precio} at={1.5 + i * 0.2} className="hz-card">
                <Foto desde={p.foto[0]} hasta={p.foto[1]} icon={p.icon} className="h-[8em]" />
                <div className="hz-card-body">
                  <b className="hz-price">{p.precio}</b>
                  <span><BedDouble size="1em" /> {p.tipo}</span>
                  <span className="hz-muted">{p.zona}</span>
                </div>
              </In>
            ))}
          </div>
        </Scroll>
      </div>
      <Pop at={3.4} className="hz-fab">
        <MessageCircle size="1.6em" />
      </Pop>
    </div>
  );
}

export default function Inmobiliaria({ modo }) {
  return modo === "desktop" ? <Desktop /> : <Mobile />;
}
