import { ArrowLeft, Check, CheckCheck, FileText, Home, MessageCircle, Package, Phone, Users } from "lucide-react";
import { In, Pop, StatusBar, Swap, Tap, Type } from "./ui";

const ITEMS = [
  { producto: "Pintura látex 20 L", cant: 4, precio: "$ 38.500", sub: "$ 154.000" },
  { producto: "Rodillo antigoteo", cant: 10, precio: "$ 4.200", sub: "$ 42.000" },
  { producto: "Cinta de papel 48 mm", cant: 20, precio: "$ 2.465", sub: "$ 49.300" },
];
const TOTAL = "$ 245.300";
const ENVIO = 2.9; // segundo en que se toca "Enviar por WhatsApp"

/** Notebook: panel del vendedor armando el presupuesto. */
function Desktop() {
  return (
    <div className="hz-site hz-app">
      <aside className="hz-side">
        <span className="hz-side-logo">Distribuidora Andes</span>
        <span><Home size="1em" /> Inicio</span>
        <span className="hz-side-on"><FileText size="1em" /> Presupuestos</span>
        <span><Users size="1em" /> Clientes</span>
        <span><Package size="1em" /> Productos</span>
      </aside>
      <main className="hz-pad">
        <div className="hz-app-head">
          <p className="hz-h2">Nuevo presupuesto #0142</p>
          <Pop at={ENVIO + 0.4} as="span" className="hz-chip-ok"><Check size="1em" strokeWidth={3} /> Enviado</Pop>
        </div>
        <span className="hz-field"><small>Cliente</small><Type at={0.4}>Ferretería Norte · Martín</Type></span>
        <div className="hz-table">
          <div className="hz-tr hz-th"><span>Producto</span><span>Cant.</span><span>Precio</span><span>Subtotal</span></div>
          {ITEMS.map((it, i) => (
            <In key={it.producto} at={1 + i * 0.5} className="hz-tr">
              <span>{it.producto}</span><span>{it.cant}</span><span>{it.precio}</span><b>{it.sub}</b>
            </In>
          ))}
        </div>
        <div className="hz-app-foot">
          <span className="hz-total">
            Total <Swap valores={["$ 0", "$ 154.000", "$ 196.000", TOTAL]} tiempos={[1, 1.5, 2]} />
          </span>
          <span className="hz-btn hz-btn-ghost"><FileText size="1em" /> Ver PDF</span>
          <span className="hz-btn hz-btn-wa relative">
            <MessageCircle size="1em" /> Enviar por WhatsApp
            <Tap at={ENVIO} fx="-6em" fy="-4em" />
          </span>
        </div>
      </main>
    </div>
  );
}

/** Celular: el cliente recibe el presupuesto en WhatsApp. */
function Mobile() {
  return (
    <div className="hz-site hz-wa">
      <StatusBar oscura />
      <div className="hz-wa-head">
        <ArrowLeft size="1.2em" />
        <span className="hz-wa-avatar">DA</span>
        <span><b>Distribuidora Andes</b><br /><small>en línea</small></span>
        <Phone size="1.1em" />
      </div>
      <div className="hz-wa-chat">
        <span className="hz-wa-day">HOY</span>
        <div className="hz-msg hz-msg-out">
          Hola! ¿Me pasás precio de pintura, rodillos y cinta?
          <small>10:02 <CheckCheck size="1.1em" className="hz-wa-blue" /></small>
        </div>
        {/* "escribiendo…" y el primer mensaje ocupan el mismo lugar */}
        <div className="hz-stack">
          <In at={1}>
            <div className="hz-out hz-msg hz-msg-in hz-typing" style={{ "--d": `${ENVIO + 0.4}s` }}>
              <i /><i /><i />
            </div>
          </In>
          <In at={ENVIO + 0.5} className="hz-msg hz-msg-in">
            ¡Hola Martín! Te paso el presupuesto 👇
            <small>10:05</small>
          </In>
        </div>
        <In at={ENVIO + 0.9} className="hz-msg hz-msg-in hz-msg-pdf">
          <span className="hz-pdf">
            <span className="hz-pdf-icon">PDF</span>
            <span><b>Presupuesto-0142.pdf</b><br /><small>1 página · {TOTAL}</small></span>
          </span>
          <small>10:05</small>
        </In>
        <In at={ENVIO + 1.9} className="hz-msg hz-msg-out">
          Perfecto, avanzamos 🙌
          <small>10:06 <CheckCheck size="1.1em" className="hz-wa-blue" /></small>
        </In>
      </div>
    </div>
  );
}

export default function Presupuestos({ modo }) {
  return modo === "desktop" ? <Desktop /> : <Mobile />;
}
