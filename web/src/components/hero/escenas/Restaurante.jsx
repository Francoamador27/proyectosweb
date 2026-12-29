import { CakeSlice, Coffee, MessageCircle, Pizza, Plus, Salad, ShoppingBag, Soup, UtensilsCrossed } from "lucide-react";
import { In, StatusBar, Swap, Tap } from "./ui";

const PLATOS = [
  { nombre: "Sorrentinos de jamón", precio: "$ 9.800", foto: ["#fdba74", "#c2410c"], icon: UtensilsCrossed },
  { nombre: "Pizza napolitana", precio: "$ 11.200", foto: ["#fca5a5", "#b91c1c"], icon: Pizza },
  { nombre: "Ensalada César", precio: "$ 8.600", foto: ["#bef264", "#4d7c0f"], icon: Salad },
  { nombre: "Locro criollo", precio: "$ 10.500", foto: ["#fcd34d", "#b45309"], icon: Soup },
  { nombre: "Flan casero", precio: "$ 4.900", foto: ["#fde68a", "#a16207"], icon: CakeSlice },
  { nombre: "Café con medialunas", precio: "$ 4.200", foto: ["#d6d3d1", "#57534e"], icon: Coffee },
];
// Se agregan el plato 0 y el 2: 9.800 + 8.600 = 18.400
const TOQUES = { 0: 1.3, 2: 2.3 };

const Logo = () => (
  <span className="hz-logo hz-logo-serif">La Cantina de Ana</span>
);

const Carrito = () => (
  <span className="hz-cart">
    <ShoppingBag size="1.3em" />
    <Swap className="hz-badge" valores={["0", "1", "2"]} tiempos={[1.5, 2.5]} />
  </span>
);

const BarraPedido = () => (
  <In at={3.2} className="hz-orderbar">
    <span><b>2 productos</b> · $ 18.400</span>
    <span className="hz-btn hz-btn-wa"><MessageCircle size="1em" /> Pedir por WhatsApp</span>
  </In>
);

function Desktop() {
  return (
    <div className="hz-site">
      <nav className="hz-nav">
        <Logo />
        <span className="hz-nav-links"><span>Menú</span><span>Reservas</span><span>Dónde estamos</span></span>
        <Carrito />
      </nav>
      <div className="hz-pad">
        <div className="hz-tabs">
          <span className="hz-tab-on">Platos</span><span>Pizzas</span><span>Postres</span><span>Bebidas</span>
        </div>
        <div className="hz-grid3">
          {PLATOS.map((p, i) => (
            <div key={p.nombre} className="hz-card hz-dish">
              <Foto2 p={p} />
              <span className="hz-dish-body">
                <span>{p.nombre}<br /><b className="hz-price">{p.precio}</b></span>
                <span className="hz-plus relative">
                  <Plus size="1em" strokeWidth={3} />
                  {TOQUES[i] && <Tap at={TOQUES[i]} fx={i === 0 ? "5em" : "-5em"} fy="5em" />}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
      <BarraPedido />
    </div>
  );
}

const Foto2 = ({ p, chica }) => (
  <div className={chica ? "hz-thumb" : "hz-dish-foto"} style={{ background: `linear-gradient(135deg, ${p.foto[0]}, ${p.foto[1]})` }}>
    <p.icon size="45%" strokeWidth={1.6} color="rgba(255,255,255,.9)" />
  </div>
);

function Mobile() {
  return (
    <div className="hz-site">
      <StatusBar />
      <nav className="hz-nav">
        <Logo />
        <Carrito />
      </nav>
      <div className="hz-pad">
        <div className="hz-tabs">
          <span className="hz-tab-on">Platos</span><span>Pizzas</span><span>Postres</span>
        </div>
        {PLATOS.slice(0, 5).map((p, i) => (
          <div key={p.nombre} className="hz-row">
            <Foto2 p={p} chica />
            <span className="hz-row-text">{p.nombre}<br /><b className="hz-price">{p.precio}</b></span>
            <span className="hz-plus relative">
              <Plus size="1em" strokeWidth={3} />
              {TOQUES[i] && <Tap at={TOQUES[i]} modo="mobile" />}
            </span>
          </div>
        ))}
      </div>
      <BarraPedido />
    </div>
  );
}

export default function Restaurante({ modo }) {
  return modo === "desktop" ? <Desktop /> : <Mobile />;
}
