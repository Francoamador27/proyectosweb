import { Briefcase, Check, HeartHandshake, Menu, Scale, Users } from "lucide-react";
import { Pop, Scroll, StatusBar, Tap, Type } from "./ui";

const AREAS = [
  { titulo: "Derecho laboral", texto: "Despidos, indemnizaciones y reclamos.", icon: Briefcase },
  { titulo: "Familia", texto: "Divorcios, alimentos y sucesiones.", icon: HeartHandshake },
  { titulo: "Empresas", texto: "Contratos, sociedades y cobranzas.", icon: Users },
];

const Logo = () => (
  <span className="hz-logo hz-logo-serif">
    <Scale size="1.1em" /> Ferreyra & Asoc.
  </span>
);

const Formulario = ({ modo, at }) => (
  <div className="hz-card hz-pad-sm hz-form">
    <p className="hz-h2">Contanos tu caso</p>
    <span className="hz-field"><small>Nombre</small><Type at={at}>Martín Pérez</Type></span>
    <span className="hz-field"><small>Teléfono</small><Type at={at + 0.4}>351 555-0142</Type></span>
    <span className="hz-field hz-field-lg"><small>Consulta</small><Type at={at + 0.8}>Quiero asesoramiento por un despido.</Type></span>
    <span className="hz-btn hz-btn-block relative">
      Enviar consulta
      <Tap at={at + 1.5} modo={modo} fx="-5em" fy="3em" />
    </span>
  </div>
);

const Enviado = ({ at }) => (
  <Pop at={at} className="hz-confirm">
    <span className="hz-confirm-icon"><Check size="1.2em" strokeWidth={3} /></span>
    <span><b>Consulta enviada</b><br />Te respondemos hoy mismo.</span>
  </Pop>
);

function Desktop() {
  return (
    <div className="hz-site">
      <nav className="hz-nav">
        <Logo />
        <span className="hz-nav-links"><span>Áreas</span><span>Nosotros</span><span>Contacto</span></span>
        <span className="hz-btn hz-btn-sm">Agendar consulta</span>
      </nav>
      <div className="hz-viewport">
        <Scroll at={0.8} dur={1.5} y="-17em">
          <header className="hz-estudio-hero">
            <span className="hz-kicker">Abogados en Córdoba</span>
            <p className="hz-h1 hz-white">Asesoramiento legal claro y cercano</p>
            <span className="hz-white-soft">Más de 20 años acompañando a personas y empresas.</span>
          </header>
          <div className="hz-pad">
            <div className="hz-grid3">
              {AREAS.map((a) => (
                <div key={a.titulo} className="hz-card hz-pad-sm">
                  <a.icon size="1.6em" className="hz-acc" />
                  <b>{a.titulo}</b>
                  <span className="hz-muted">{a.texto}</span>
                </div>
              ))}
            </div>
            <div className="hz-estudio-contacto">
              <div>
                <p className="hz-h2">Primera consulta sin cargo</p>
                <span className="hz-muted">Escribinos y te llamamos para coordinar una reunión en el estudio o por videollamada.</span>
              </div>
              <Formulario at={2.5} />
            </div>
          </div>
        </Scroll>
      </div>
      <Enviado at={4.4} />
    </div>
  );
}

function Mobile() {
  return (
    <div className="hz-site">
      <StatusBar oscura />
      <nav className="hz-nav hz-nav-dark">
        <Logo />
        <Menu size="1.4em" />
      </nav>
      <div className="hz-viewport">
        <Scroll at={0.8} dur={1.5} y="-24em">
          <header className="hz-estudio-hero">
            <span className="hz-kicker">Abogados en Córdoba</span>
            <p className="hz-h1 hz-white">Asesoramiento legal claro y cercano</p>
          </header>
          <div className="hz-pad">
            {AREAS.map((a) => (
              <div key={a.titulo} className="hz-row">
                <a.icon size="1.6em" className="hz-acc" />
                <span className="hz-row-text"><b>{a.titulo}</b><br /><span className="hz-muted">{a.texto}</span></span>
              </div>
            ))}
            <Formulario modo="mobile" at={2.5} />
          </div>
        </Scroll>
      </div>
      <Enviado at={4.4} />
    </div>
  );
}

export default function Estudio({ modo }) {
  return modo === "desktop" ? <Desktop /> : <Mobile />;
}
