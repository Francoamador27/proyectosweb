import { CalendarCheck, Check, Clock, ShieldCheck, Stethoscope } from "lucide-react";
import { In, Pop, Sel, StatusBar, Tap } from "./ui";

const HORARIOS = ["9:00", "10:30", "11:15", "16:00", "17:30", "18:15"];
const ELEGIDO = "10:30";
const DIAS = ["L", "M", "M", "J", "V", "S", "D"];

const Logo = () => (
  <span className="hz-logo">
    <Stethoscope size="1.2em" /> Consultorio Gómez
  </span>
);

const Confirmado = ({ at }) => (
  <Pop at={at} className="hz-confirm">
    <span className="hz-confirm-icon"><Check size="1.2em" strokeWidth={3} /></span>
    <span>
      <b>Turno confirmado</b>
      <br />Jueves 18 de marzo · {ELEGIDO} hs
      <br /><small>Te llega el recordatorio por WhatsApp</small>
    </span>
  </Pop>
);

function Desktop() {
  // marzo empieza en lunes: 31 días en 5 filas
  const dias = Array.from({ length: 35 }, (_, i) => (i < 31 ? i + 1 : null));
  return (
    <div className="hz-site">
      <nav className="hz-nav">
        <Logo />
        <span className="hz-nav-links">
          <span>Especialidades</span><span>Equipo</span><span>Obras sociales</span>
        </span>
        <span className="hz-btn hz-btn-sm">Sacar turno</span>
      </nav>

      <div className="hz-pad hz-consul">
        <div className="hz-consul-info">
          <span className="hz-avatar"><Stethoscope size="45%" /></span>
          <p className="hz-h2">Dra. Laura Gómez</p>
          <span className="hz-muted">Odontología general y estética</span>
          <ul className="hz-list">
            <li><ShieldCheck size="1em" /> Atendemos obras sociales</li>
            <li><Clock size="1em" /> Lunes a viernes de 9 a 19 hs</li>
            <li><CalendarCheck size="1em" /> Turnos online las 24 hs</li>
          </ul>
        </div>

        <div className="hz-card hz-pad-sm">
          <b>Elegí día y horario</b>
          <span className="hz-muted"> · Marzo</span>
          <div className="hz-cal">
            {DIAS.map((d, i) => <span key={i} className="hz-cal-head">{d}</span>)}
            {dias.map((d, i) =>
              d === 18 ? (
                <Sel key={i} at={1.1} className="hz-cal-day relative">
                  18
                  <Tap at={1.1} fx="6em" fy="4em" />
                </Sel>
              ) : (
                <span key={i} className={`hz-cal-day ${d && d < 16 ? "hz-off" : ""}`}>{d}</span>
              )
            )}
          </div>
          <In at={1.5} className="hz-slots">
            {HORARIOS.map((h) =>
              h === ELEGIDO ? (
                <Sel key={h} at={2.4} className="hz-slot relative">
                  {h}
                  <Tap at={2.4} fx="-4em" fy="-3em" />
                </Sel>
              ) : (
                <span key={h} className="hz-slot">{h}</span>
              )
            )}
          </In>
        </div>
      </div>

      <Confirmado at={3.1} />
    </div>
  );
}

function Mobile() {
  const semana = [15, 16, 17, 18, 19, 20, 21];
  return (
    <div className="hz-site">
      <StatusBar />
      <nav className="hz-nav">
        <Logo />
      </nav>
      <div className="hz-pad">
        <div className="hz-doc-mini">
          <span className="hz-avatar"><Stethoscope size="45%" /></span>
          <span><b>Dra. Laura Gómez</b><br /><span className="hz-muted">Odontología</span></span>
        </div>
        <p className="hz-h2">Sacá tu turno</p>
        <div className="hz-week">
          {semana.map((d, i) =>
            d === 18 ? (
              <Sel key={d} at={1.1} className="hz-week-day relative">
                <small>{DIAS[i]}</small>{d}
                <Tap at={1.1} modo="mobile" />
              </Sel>
            ) : (
              <span key={d} className="hz-week-day"><small>{DIAS[i]}</small>{d}</span>
            )
          )}
        </div>
        <In at={1.5} className="hz-slots hz-slots-2">
          {HORARIOS.map((h) =>
            h === ELEGIDO ? (
              <Sel key={h} at={2.4} className="hz-slot relative">
                {h}
                <Tap at={2.4} modo="mobile" />
              </Sel>
            ) : (
              <span key={h} className="hz-slot">{h}</span>
            )
          )}
        </In>
      </div>
      <Confirmado at={3.1} />
    </div>
  );
}

export default function Consultorio({ modo }) {
  return modo === "desktop" ? <Desktop /> : <Mobile />;
}
